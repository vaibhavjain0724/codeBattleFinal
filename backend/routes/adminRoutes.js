const express = require("express")
const router = express.Router()

const {
  verifyAdminCode,
  createProblem,
  listProblems,
  deleteProblem,
  listBannedUsers,
  unbanUser,
  manualBanUser,
} = require("../controllers/adminController")

// POST /api/admin/verify — check if admin code is valid
router.post("/verify", verifyAdminCode)

// POST /api/admin/problems — create a new problem (admin code in body)
router.post("/problems", createProblem)

// GET /api/admin/problems — list all problems with metadata
router.get("/problems", listProblems)

// DELETE /api/admin/problems/:id — delete a problem (admin code in body)
router.delete("/problems/:id", deleteProblem)

// ── Ban management ──────────────────────────────────────────────────────────
// GET  /api/admin/banned-users       — list all banned users
router.get("/banned-users", listBannedUsers)

// POST /api/admin/unban/:userId      — unban a user (adminCode in body)
router.post("/unban/:userId", unbanUser)

// POST /api/admin/ban/:userId        — manually ban a user (adminCode in body)
router.post("/ban/:userId", manualBanUser)

module.exports = router
