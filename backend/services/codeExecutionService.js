const axios = require("axios")
const fs = require("fs")
const path = require("path")
const { exec } = require("child_process")
const Docker = require("dockerode")

// ── Docker client (talks to host daemon via mounted socket) ──────────────────
const docker = new Docker({ socketPath: "/var/run/docker.sock" })

// Judge0 Language IDs
const JUDGE0_LANGUAGE_IDS = {
    python: 71,       // Python 3
    python3: 71,      // Python 3
    javascript: 63,   // Node.js
    nodejs: 63,       // Node.js
    cpp: 54,          // C++ GCC
    java: 62          // Java OpenJDK
}

// Language → Docker image + run command factory
const SANDBOX_CONFIGS = {
    python: {
        image: "python:3.12-alpine",
        getCmd: (filename) => ["python3", `/sandbox/${filename}`],
        filename: "main.py"
    },
    python3: {
        image: "python:3.12-alpine",
        getCmd: (filename) => ["python3", `/sandbox/${filename}`],
        filename: "main.py"
    },
    nodejs: {
        image: "node:20-alpine",
        getCmd: (filename) => ["node", `/sandbox/${filename}`],
        filename: "index.js"
    },
    javascript: {
        image: "node:20-alpine",
        getCmd: (filename) => ["node", `/sandbox/${filename}`],
        filename: "index.js"
    },
    cpp: {
        image: "gcc:13-bookworm",
        getCmd: () => ["/bin/bash", "-c", "g++ -O2 -o /sandbox/main /sandbox/main.cpp && /sandbox/main"],
        filename: "main.cpp"
    },
    java: {
        image: "openjdk:17-slim",
        getCmd: () => ["/bin/bash", "-c", "javac /sandbox/Main.java && java -cp /sandbox Main"],
        filename: "Main.java"
    }
}

// Names for OneCompiler fallback
const FILE_NAMES = {
    nodejs: "index.js",
    javascript: "index.js",
    python: "main.py",
    python3: "main.py",
    cpp: "main.cpp",
    java: "Main.java",
}

// ── Judge0 API Runner (Free Cloud Compiler Engine) ───────────────────────────
const runJudge0 = async (language, code, input) => {
    const langId = JUDGE0_LANGUAGE_IDS[language]
    if (!langId) throw new Error(`Unsupported Judge0 language: ${language}`)

    const response = await axios.post(
        "https://ce.judge0.com/submissions?wait=true",
        {
            source_code: code,
            language_id: langId,
            stdin: input || ""
        },
        {
            headers: { "Content-Type": "application/json" },
            timeout: 10000
        }
    )

    const data = response.data
    const isError = data.status?.id > 3 // status > 3 indicates Compilation Error, TLE, Memory Limit, or Runtime Error
    const executionTime = data.time ? Math.round(parseFloat(data.time) * 1000) : 0

    let exception = null
    if (data.status?.id === 5) exception = "Time Limit Exceeded"
    else if (data.status?.id === 6) exception = "Compilation Error"
    else if (data.status?.id >= 7) exception = "Runtime Error"

    return {
        status: "success",
        stdout: data.stdout || "",
        stderr: data.stderr || data.compile_output || (isError ? data.status?.description : "") || "",
        exception,
        executionTime
    }
}

// ── Pull Docker image if not already present ─────────────────────────────────
const pulledImages = new Set()
const ensureImage = async (image) => {
    if (pulledImages.has(image)) return
    try {
        await docker.getImage(image).inspect()
        pulledImages.add(image)
    } catch {
        console.log(`[Docker] Pulling image: ${image}`)
        await new Promise((resolve, reject) => {
            docker.pull(image, (err, stream) => {
                if (err) return reject(err)
                docker.modem.followProgress(stream, (pullErr) => {
                    if (pullErr) return reject(pullErr)
                    pulledImages.add(image)
                    resolve()
                })
            })
        })
    }
}

// ── Sandboxed Docker runner ───────────────────────────────────────────────────
const runInDocker = async (language, code, stdin) => {
    const config = SANDBOX_CONFIGS[language]
    if (!config) throw new Error(`Unsupported language: ${language}`)

    const startTime = Date.now()
    const dirName = "exec_" + Math.random().toString(36).substring(2, 10)
    const tempDir = path.join(__dirname, "..", "temp_exec", dirName)
    fs.mkdirSync(tempDir, { recursive: true })
    const sourceFile = path.join(tempDir, config.filename)
    fs.writeFileSync(sourceFile, code)

    const stdinFile = path.join(tempDir, "stdin.txt")
    fs.writeFileSync(stdinFile, stdin != null ? String(stdin) : "")

    let container = null
    try {
        await ensureImage(config.image)

        container = await docker.createContainer({
            Image: config.image,
            Cmd: config.getCmd(config.filename),
            AttachStdout: true,
            AttachStderr: true,
            OpenStdin: true,
            StdinOnce: true,
            NetworkDisabled: true,
            HostConfig: {
                Memory: 128 * 1024 * 1024,
                MemorySwap: 128 * 1024 * 1024,
                NanoCpus: 500_000_000,
                ReadonlyRootfs: false,
                AutoRemove: true,
                Binds: [`${tempDir}:/sandbox`],
                PidsLimit: 64,
                SecurityOpt: ["no-new-privileges"],
            },
            WorkingDir: "/sandbox",
        })

        const stream = await container.attach({ stream: true, stdin: true, stdout: true, stderr: true })
        await container.start()

        if (stdin != null && String(stdin).length > 0) {
            stream.write(String(stdin))
        }
        stream.end()

        let stdout = ""
        let stderr = ""
        let timedOut = false

        const outputCollect = new Promise((resolve) => {
            container.modem.demuxStream(
                stream,
                { write: (chunk) => { stdout += chunk.toString() } },
                { write: (chunk) => { stderr += chunk.toString() } }
            )
            stream.on("end", resolve)
        })

        const timeout = new Promise((resolve) => {
            setTimeout(() => {
                timedOut = true
                try { container.kill() } catch (_) {}
                resolve()
            }, 8000)
        })

        await Promise.race([outputCollect, timeout])
        const executionTime = Date.now() - startTime

        return {
            status: "success",
            stdout: stdout.trim(),
            stderr: stderr.trim(),
            exception: timedOut ? "Time Limit Exceeded" : null,
            executionTime
        }
    } catch (err) {
        const executionTime = Date.now() - startTime
        return {
            status: "success",
            stdout: "",
            stderr: err.message || String(err),
            exception: err.message?.includes("OOM") ? "Memory Limit Exceeded" : "Runtime Error",
            executionTime
        }
    } finally {
        try { fs.rmSync(tempDir, { recursive: true, force: true }) } catch (_) {}
    }
}

// ── Local fallback runners ───────────────────────────────────────────────────
const runLocalCmd = (cmd, stdinInput, options = {}) => {
    return new Promise((resolve) => {
        const child = exec(cmd, options, (error, stdout, stderr) => {
            resolve({
                stdout: stdout || "",
                stderr: stderr || "",
                error: error ? error.message : null
            })
        })
        if (child.stdin) {
            try {
                if (stdinInput !== undefined && stdinInput !== null && stdinInput !== "") {
                    child.stdin.write(String(stdinInput))
                }
                child.stdin.end()
            } catch (_) {}
        }
    })
}

const runLocalJS = async (code, stdin) => {
    const dirName = "exec_" + Math.random().toString(36).substring(2, 10)
    const tempDir = path.join(__dirname, "..", "temp_exec", dirName)
    fs.mkdirSync(tempDir, { recursive: true })
    const jsFile = path.join(tempDir, "main.js")
    fs.writeFileSync(jsFile, code)
    const startTime = Date.now()
    const runRes = await runLocalCmd(`node "${jsFile}"`, stdin, { timeout: 5000 })
    const executionTime = Date.now() - startTime
    try { fs.rmSync(tempDir, { recursive: true, force: true }) } catch (_) {}
    return { status: "success", stdout: runRes.stdout, stderr: runRes.stderr, exception: runRes.error ? (runRes.error.includes("timeout") ? "Time Limit Exceeded" : runRes.error) : null, executionTime }
}

const runLocalPython = async (code, stdin) => {
    const dirName = "exec_" + Math.random().toString(36).substring(2, 10)
    const tempDir = path.join(__dirname, "..", "temp_exec", dirName)
    fs.mkdirSync(tempDir, { recursive: true })
    const pyFile = path.join(tempDir, "main.py")
    fs.writeFileSync(pyFile, code)
    const startTime = Date.now()
    const runRes = await runLocalCmd(`python3 "${pyFile}"`, stdin, { timeout: 5000 })
    const executionTime = Date.now() - startTime
    try { fs.rmSync(tempDir, { recursive: true, force: true }) } catch (_) {}
    return { status: "success", stdout: runRes.stdout, stderr: runRes.stderr, exception: runRes.error ? (runRes.error.includes("timeout") ? "Time Limit Exceeded" : runRes.error) : null, executionTime }
}

const runLocalCpp = async (code, stdin) => {
    const dirName = "exec_" + Math.random().toString(36).substring(2, 10)
    const tempDir = path.join(__dirname, "..", "temp_exec", dirName)
    fs.mkdirSync(tempDir, { recursive: true })
    const cppFile = path.join(tempDir, "main.cpp")
    const binaryFile = path.join(tempDir, "main.out")
    fs.writeFileSync(cppFile, code)
    const includePath = path.join(__dirname, "..", "temp_exec")
    const compileRes = await runLocalCmd(`g++ -O2 -I "${includePath}" "${cppFile}" -o "${binaryFile}"`, "")
    if (compileRes.error || compileRes.stderr) {
        try { fs.rmSync(tempDir, { recursive: true, force: true }) } catch (_) {}
        return { status: "success", stdout: "", stderr: compileRes.stderr || compileRes.error, exception: "Compilation Error" }
    }
    const startTime = Date.now()
    const runRes = await runLocalCmd(`"${binaryFile}"`, stdin, { timeout: 5000 })
    const executionTime = Date.now() - startTime
    try { fs.rmSync(tempDir, { recursive: true, force: true }) } catch (_) {}
    return { status: "success", stdout: runRes.stdout, stderr: runRes.stderr, exception: runRes.error ? (runRes.error.includes("timeout") ? "Time Limit Exceeded" : runRes.error) : null, executionTime }
}

const runLocalJava = async (code, stdin) => {
    const dirName = "exec_" + Math.random().toString(36).substring(2, 10)
    const tempDir = path.join(__dirname, "..", "temp_exec", dirName)
    fs.mkdirSync(tempDir, { recursive: true })
    const javaFile = path.join(tempDir, "Main.java")
    fs.writeFileSync(javaFile, code)
    const compileRes = await runLocalCmd(`javac "${javaFile}"`, "")
    if (compileRes.error || compileRes.stderr) {
        try { fs.rmSync(tempDir, { recursive: true, force: true }) } catch (_) {}
        return { status: "success", stdout: "", stderr: compileRes.stderr || compileRes.error, exception: "Compilation Error" }
    }
    const startTime = Date.now()
    const runRes = await runLocalCmd(`java -cp "${tempDir}" Main`, stdin, { timeout: 5000 })
    const executionTime = Date.now() - startTime
    try { fs.rmSync(tempDir, { recursive: true, force: true }) } catch (_) {}
    return { status: "success", stdout: runRes.stdout, stderr: runRes.stderr, exception: runRes.error ? (runRes.error.includes("timeout") ? "Time Limit Exceeded" : runRes.error) : null, executionTime }
}

// ── Probe whether Docker socket is available ─────────────────────────────────
let dockerAvailable = null
const checkDocker = async () => {
    if (dockerAvailable !== null) return dockerAvailable
    try {
        await docker.ping()
        dockerAvailable = process.env.DOCKER_SANDBOX_ENABLED !== "false"
        console.log("[CodeExecution] Docker sandbox: available ✓")
    } catch {
        dockerAvailable = false
        console.warn("[CodeExecution] Docker socket not reachable — using cloud/local execution")
    }
    return dockerAvailable
}

// ── Main entry point ─────────────────────────────────────────────────────────
const runCode = async (language, code, input) => {

    // ── Tier 1: Judge0 CE API (Primary Cloud Compiler Engine - Free) ──────────
    try {
        const judge0Result = await runJudge0(language, code, input)
        if (judge0Result) return judge0Result
    } catch (err) {
        console.warn("[CodeExecution] Judge0 CE API failed:", err.message)
    }

    // ── Tier 2: OneCompiler API ──────────────────────────────────────────────
    if (process.env.ONECOMPILER_API_KEY) {
        try {
            const fileName = FILE_NAMES[language] || "main.txt"
            const response = await axios.post(
                "https://api.onecompiler.com/v1/run",
                {
                    language,
                    stdin: input || "",
                    files: [{ name: fileName, content: code }]
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                        "X-API-Key": process.env.ONECOMPILER_API_KEY
                    },
                    timeout: 7000
                }
            )
            const result = response.data
            if (result && result.status !== "failed" && !result.error) {
                return result
            }
        } catch (err) {
            console.warn("[CodeExecution] OneCompiler failed:", err.message)
        }
    }

    // ── Tier 3: Docker Sandbox ───────────────────────────────────────────────
    if (await checkDocker() && SANDBOX_CONFIGS[language]) {
        try {
            return await runInDocker(language, code, input)
        } catch (dockerErr) {
            console.error("[CodeExecution] Docker sandbox error:", dockerErr.message)
        }
    }

    // ── Tier 4: Bare-metal local execution ───────────────────────────────────
    try {
        if (language === "cpp") return await runLocalCpp(code, input)
        if (language === "python" || language === "python3") return await runLocalPython(code, input)
        if (language === "nodejs" || language === "javascript") return await runLocalJS(code, input)
        if (language === "java") return await runLocalJava(code, input)
    } catch (localErr) {
        console.error("[CodeExecution] Local execution failed:", localErr.message)
    }

    return { status: "failed", exception: "Execution failed — no compilers available" }
}

module.exports = { runCode }