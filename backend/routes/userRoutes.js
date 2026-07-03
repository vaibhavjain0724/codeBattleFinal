const express = require("express")
const router = express.Router()

const authMiddleware = require("../middleware/authMiddleware")

const { getProfile, getLeaderboard, getStreak } = require("../controllers/userController")

// Public route — no auth needed
router.get("/leaderboard", getLeaderboard)

// Protected routes
router.get("/me", authMiddleware, getProfile)
router.get("/streak", authMiddleware, getStreak)

module.exports = router