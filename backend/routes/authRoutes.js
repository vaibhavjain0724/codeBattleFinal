const express = require("express")
const router = express.Router()

const { signup, login, verifyEmail, resendOTP } = require("../controllers/authController")
// import all auth controllers

router.post("/signup", signup)
// POST /api/auth/signup

router.post("/login", login)
// POST /api/auth/login

router.post("/verify-email", verifyEmail)
// POST /api/auth/verify-email

router.post("/resend-otp", resendOTP)
// POST /api/auth/resend-otp

module.exports = router