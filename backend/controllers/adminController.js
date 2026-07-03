const Problem = require("../models/Problems")
const User = require("../models/User")

// The admin code — change this to whatever you want
const ADMIN_CODE = "codebattle2026"

// POST /api/admin/verify — verify admin code
exports.verifyAdminCode = (req, res) => {
  const { code } = req.body
  if (code === ADMIN_CODE) {
    return res.json({ success: true })
  }
  return res.status(403).json({ success: false, message: "Invalid admin code" })
}

// POST /api/admin/problems — create a new problem
exports.createProblem = async (req, res) => {
  try {
    const { adminCode, title, description, difficulty, tags, examples, testCases, boilerplate, constraints } = req.body

    // Verify admin code
    if (adminCode !== ADMIN_CODE) {
      return res.status(403).json({ error: "Invalid admin code" })
    }

    // Validate required fields
    if (!title || !description || !difficulty) {
      return res.status(400).json({ error: "title, description, and difficulty are required" })
    }

    if (!testCases || testCases.length === 0) {
      return res.status(400).json({ error: "At least one test case is required" })
    }

    const problem = new Problem({
      title,
      description,
      difficulty: difficulty.toLowerCase(),
      tags: tags || [],
      examples: examples || [],
      testCases,
      boilerplate: boilerplate || {},
      constraints: constraints || [],
    })

    await problem.save()

    res.status(201).json({
      message: "Problem created successfully",
      problem: {
        _id: problem._id,
        title: problem.title,
        difficulty: problem.difficulty,
        testCaseCount: problem.testCases.length,
      }
    })

  } catch (error) {
    console.error("Create problem error:", error.message)
    res.status(500).json({ error: "Failed to create problem: " + error.message })
  }
}

// GET /api/admin/problems — list all problems with test case counts (admin view)
exports.listProblems = async (req, res) => {
  try {
    const problems = await Problem.find()
      .select("title difficulty tags testCases examples")
      .sort({ difficulty: 1, title: 1 })

    const result = problems.map(p => ({
      _id: p._id,
      title: p.title,
      difficulty: p.difficulty,
      tags: p.tags,
      testCaseCount: p.testCases?.length || 0,
      exampleCount: p.examples?.length || 0,
    }))

    res.json(result)
  } catch (error) {
    res.status(500).json({ error: "Failed to list problems" })
  }
}

// DELETE /api/admin/problems/:id — delete a problem
exports.deleteProblem = async (req, res) => {
  try {
    const { adminCode } = req.body
    if (adminCode !== ADMIN_CODE) {
      return res.status(403).json({ error: "Invalid admin code" })
    }

    const problem = await Problem.findByIdAndDelete(req.params.id)
    if (!problem) {
      return res.status(404).json({ error: "Problem not found" })
    }

    res.json({ message: "Problem deleted successfully", title: problem.title })
  } catch (error) {
    res.status(500).json({ error: "Failed to delete problem" })
  }
}

// GET /api/admin/banned-users — list all battle-banned users
exports.listBannedUsers = async (req, res) => {
  try {
    const users = await User.find({ battleBanned: true })
      .select("username email careerSuspicion bannedAt banReason")
      .sort({ bannedAt: -1 })
    res.json(users)
  } catch (error) {
    res.status(500).json({ error: "Failed to list banned users" })
  }
}

// POST /api/admin/unban/:userId — unban a user
exports.unbanUser = async (req, res) => {
  try {
    const { adminCode } = req.body
    if (adminCode !== ADMIN_CODE) return res.status(403).json({ error: "Invalid admin code" })

    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { battleBanned: false, bannedAt: null, banReason: null },
      { new: true }
    ).select("username email careerSuspicion battleBanned")

    if (!user) return res.status(404).json({ error: "User not found" })
    res.json({ message: `${user.username} has been unbanned.`, user })
  } catch (error) {
    res.status(500).json({ error: "Failed to unban user" })
  }
}

// POST /api/admin/ban/:userId — manually ban a user
exports.manualBanUser = async (req, res) => {
  try {
    const { adminCode, reason } = req.body
    if (adminCode !== ADMIN_CODE) return res.status(403).json({ error: "Invalid admin code" })

    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { battleBanned: true, bannedAt: new Date(), banReason: reason || "Manually banned by admin" },
      { new: true }
    ).select("username email careerSuspicion battleBanned")

    if (!user) return res.status(404).json({ error: "User not found" })
    res.json({ message: `${user.username} has been banned.`, user })
  } catch (error) {
    res.status(500).json({ error: "Failed to ban user" })
  }
}
