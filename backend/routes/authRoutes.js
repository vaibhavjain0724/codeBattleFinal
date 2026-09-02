const express = require("express")
const router = express.Router()

const {
    signup,
    login,
    googleAuth
} = require("../controllers/authController")

// ── Direct Signup ─────────────────────────────────────────────────────────────
router.post("/signup", signup)

// ── Standard login ─────────────────────────────────────────────────────────────
router.post("/login", login)

// ── Google OAuth ───────────────────────────────────────────────────────────────
router.post("/google", googleAuth)

module.exports = router