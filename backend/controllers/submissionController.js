const { runCode } = require("../services/codeExecutionService")
const submissionQueue = require("../services/queueService")
const Problem = require("../models/Problems")
const User = require("../models/User")

// Helper: get today as "YYYY-MM-DD"
function getTodayStr() {
  const d = new Date()
  return d.toISOString().split("T")[0]
}

// Helper: get yesterday as "YYYY-MM-DD"
function getYesterdayStr() {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return d.toISOString().split("T")[0]
}

// Helper: update streak for a user after solving a problem
async function updateStreak(user) {
  const today = getTodayStr()
  const yesterday = getYesterdayStr()

  // Already solved today — no streak change
  if (user.lastSolvedDate === today) return

  if (user.lastSolvedDate === yesterday) {
    // Consecutive day — extend streak
    user.currentStreak = (user.currentStreak || 0) + 1
  } else {
    // Streak broken — start fresh
    user.currentStreak = 1
  }

  // Update max streak
  if (user.currentStreak > (user.maxStreak || 0)) {
    user.maxStreak = user.currentStreak
  }

  user.lastSolvedDate = today

  // Add to solve history if not already
  if (!user.solveHistory) user.solveHistory = []
  if (!user.solveHistory.includes(today)) {
    user.solveHistory.push(today)
    // Keep only last 365 days
    if (user.solveHistory.length > 365) {
      user.solveHistory = user.solveHistory.slice(-365)
    }
  }
}

const runSubmission = async (req, res) => {
  try {
    const { code, language, input } = req.body

    const result = await submissionQueue.push(() => runCode(language, code, input))

    res.json(result)

  } catch (error) {
    console.error("Run error:", error.message)
    res.status(500).json({
      error: "Execution failed: " + (error.response?.data?.message || error.message)
    })
  }
}

const submitSubmission = async (req, res) => {
  try {
    const { code, language, problemId } = req.body

    if (!problemId) {
      return res.status(400).json({ error: "problemId is required" })
    }

    const problem = await Problem.findById(problemId)

    if (!problem) {
      return res.status(404).json({ error: "Problem not found" })
    }

    if (!problem.testCases || problem.testCases.length === 0) {
      return res.status(400).json({ error: "No test cases found for this problem. Cannot judge." })
    }

    // Run code against each test case (queued as a single task to prevent interleaving and ensure atomicity)
    const result = await submissionQueue.push(async () => {
      let passedCount = 0
      const totalCount = problem.testCases.length

      for (let i = 0; i < problem.testCases.length; i++) {
        const test = problem.testCases[i]

        let runResult
        try {
          runResult = await runCode(language, code, test.input)
        } catch (execErr) {
          return {
            verdict: "Runtime Error",
            details: `Test case ${i + 1}/${totalCount} — execution failed`,
            passedCount,
            totalCount,
          }
        }

        // Check for execution errors
        if (runResult.stderr || runResult.exception) {
          return {
            verdict: "Runtime Error",
            details: runResult.stderr || runResult.exception,
            passedCount,
            totalCount,
          }
        }

        // Compare output (trim whitespace for lenient matching)
        const expected = (test.output || "").trim()
        const actual = (runResult.stdout || "").trim()

        if (actual !== expected) {
          return {
            verdict: "Wrong Answer",
            details: `Failed on test case ${i + 1}/${totalCount}`,
            passedCount,
            totalCount,
          }
        }

        passedCount++
      }

      return {
        verdict: "Accepted",
        passedCount,
        totalCount,
      }
    })

    // If verdict is Accepted, update user stats + streak
    if (result.verdict === "Accepted") {
      try {
        const user = await User.findById(req.user.id || req.user.userId)

        if (user) {
          // Update streak regardless of whether problem was already solved
          await updateStreak(user)

          if (!user.practiceSolved.includes(problem._id)) {
            user.practiceSolved.push(problem._id)
            user.totalSolved += 1

            if (problem.difficulty === "easy") user.practiceStats.easy++
            if (problem.difficulty === "medium") user.practiceStats.medium++
            if (problem.difficulty === "hard") user.practiceStats.hard++
          }

          await user.save()
        }
      } catch (userErr) {
        console.error("Failed to update user stats after accepted solution:", userErr.message)
      }
    }

    res.json(result)

  } catch (error) {
    console.error("Submit error:", error.message)
    res.status(500).json({
      error: "Submission failed: " + error.message
    })
  }
}

module.exports = {
  runSubmission,
  submitSubmission
}