const express = require("express")
const router = express.Router()

const {
    sendOtp,
    verifyOtpAndSignup,
    resendOtp,
    login,
    googleAuth
} = require("../controllers/authController")

// ── OTP-based signup flow ──────────────────────────────────────────────────────
router.post("/send-otp", sendOtp)
// POST /api/auth/send-otp  →  send verification code to email

router.post("/verify-otp", verifyOtpAndSignup)
// POST /api/auth/verify-otp  →  validate code and create account

router.post("/resend-otp", resendOtp)
// POST /api/auth/resend-otp  →  resend code (60-second cooldown enforced)

// ── Standard login ─────────────────────────────────────────────────────────────
router.post("/login", login)
// POST /api/auth/login

// ── Google OAuth ───────────────────────────────────────────────────────────────
router.post("/google", googleAuth)
// POST /api/auth/google  →  verify Google ID token, return JWT

module.exports = router