const axios = require("axios")
const fs = require("fs")
const path = require("path")
const { exec } = require("child_process")

// Judge0 Language IDs
const JUDGE0_LANGUAGE_IDS = {
    python: 71,       // Python 3
    python3: 71,      // Python 3
    javascript: 63,   // Node.js
    nodejs: 63,       // Node.js
    cpp: 54,          // C++ GCC
    java: 62          // Java OpenJDK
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

    // ── Tier 3: Bare-metal local execution ───────────────────────────────────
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