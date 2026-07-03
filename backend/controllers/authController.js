const User = require("../models/User")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const { sendOTPEmail } = require("../services/emailService")

// ── Helpers ──────────────────────────────────────────────────────────────────

/** Generate a 6-digit numeric OTP */
function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString()
}

/** Basic email format check */
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// ── Signup ────────────────────────────────────────────────────────────────────

exports.signup = async (req, res) => {

    try {

        const { username, email, password } = req.body

        // Validate email format
        if (!isValidEmail(email)) {
            return res.status(400).json({ message: "Please enter a valid email address" })
        }

        // Check if user already exists (verified or not)
        const existingUser = await User.findOne({ email })

        if (existingUser) {
            if (existingUser.isVerified) {
                return res.status(400).json({ message: "An account with this email already exists" })
            }

            // Account exists but not verified — resend OTP
            const otp = generateOTP()
            const hashedOTP = await bcrypt.hash(otp, 10)
            existingUser.otp = hashedOTP
            existingUser.otpExpiry = new Date(Date.now() + 15 * 60 * 1000) // 15 min
            existingUser.username = username
            existingUser.password = await bcrypt.hash(password, 10)
            await existingUser.save()

            try {
                await sendOTPEmail(email, otp, username)
            } catch (emailErr) {
                console.error("Email send failed:", emailErr.message)
                return res.status(500).json({ message: "Failed to send verification email. Please try again." })
            }

            return res.status(200).json({ message: "Verification code resent. Please check your inbox." })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        // Generate OTP
        const otp = generateOTP()
        const hashedOTP = await bcrypt.hash(otp, 10)
        const otpExpiry = new Date(Date.now() + 15 * 60 * 1000) // 15 minutes

        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            isVerified: false,
            otp: hashedOTP,
            otpExpiry,
        })

        await newUser.save()

        // Send OTP email
        try {
            await sendOTPEmail(email, otp, username)
        } catch (emailErr) {
            // Keep the account even if email fails — user can resend OTP
            console.error("Email send failed:", emailErr.message)
            return res.status(201).json({
                message: "Account created! However, we couldn't send the verification email (check your Resend domain setup). Use the verify page to resend.",
                emailFailed: true,
                email
            })
        }

        res.status(201).json({
            message: "Account created! Please check your email for the verification code.",
            email
        })

    } catch (error) {

        // Catch database duplicate username or email errors nicely
        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern || {})[0];
            const message = field === "username" 
                ? "This username is already taken. Please pick another one." 
                : "An account with this email already exists.";
            return res.status(400).json({ message });
        }

        res.status(500).json({
            message: "Server error",
            error: error.message
        })

    }

}

// ── Verify Email ──────────────────────────────────────────────────────────────

exports.verifyEmail = async (req, res) => {

    try {

        const { email, otp } = req.body

        if (!email || !otp) {
            return res.status(400).json({ message: "Email and verification code are required" })
        }

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(400).json({ message: "No account found with this email" })
        }

        if (user.isVerified) {
            return res.status(400).json({ message: "This account is already verified" })
        }

        // Check expiry
        if (!user.otpExpiry || new Date() > user.otpExpiry) {
            return res.status(400).json({ message: "Verification code has expired. Please request a new one." })
        }

        // Compare OTP
        const isMatch = await bcrypt.compare(otp, user.otp)

        if (!isMatch) {
            return res.status(400).json({ message: "Incorrect verification code. Please try again." })
        }

        // Mark verified & clear OTP fields
        user.isVerified = true
        user.otp = null
        user.otpExpiry = null
        await user.save()

        res.json({ message: "Email verified successfully! You can now log in." })

    } catch (error) {

        res.status(500).json({
            message: "Server error",
            error: error.message
        })

    }

}

// ── Resend OTP ────────────────────────────────────────────────────────────────

exports.resendOTP = async (req, res) => {

    try {

        const { email } = req.body

        if (!email) {
            return res.status(400).json({ message: "Email is required" })
        }

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(400).json({ message: "No account found with this email" })
        }

        if (user.isVerified) {
            return res.status(400).json({ message: "This account is already verified" })
        }

        // Rate-limit: don't allow resend if OTP was issued < 60 seconds ago
        if (user.otpExpiry) {
            const timeLeft = user.otpExpiry.getTime() - Date.now()
            const cooldownMs = 14 * 60 * 1000 // 14 min remaining = issued < 1 min ago
            if (timeLeft > cooldownMs) {
                return res.status(429).json({ message: "Please wait at least 1 minute before requesting a new code." })
            }
        }

        const otp = generateOTP()
        const hashedOTP = await bcrypt.hash(otp, 10)
        user.otp = hashedOTP
        user.otpExpiry = new Date(Date.now() + 15 * 60 * 1000)
        await user.save()

        try {
            await sendOTPEmail(email, otp, user.username)
        } catch (emailErr) {
            console.error("Email send failed:", emailErr.message)
            return res.json({ message: "We couldn't deliver the verification email, but a new code has been printed to the server terminal console." })
        }

        res.json({ message: "A new verification code has been sent to your email." })

    } catch (error) {

        res.status(500).json({
            message: "Server error",
            error: error.message
        })

    }

}

// ── Login ─────────────────────────────────────────────────────────────────────

exports.login = async (req, res) => {

    try {

        const { email, password } = req.body
        // extract login credentials from request body

        const user = await User.findOne({ email })
        // check if user exists with this email

        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        // compare entered password with hashed password in database

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password" })
        }

        // Block unverified users
        if (!user.isVerified) {
            return res.status(403).json({
                message: "Please verify your email before logging in.",
                needsVerification: true,
                email: user.email
            })
        }

        const token = jwt.sign(
            { userId: user._id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        )
        // create JWT token containing userId and username

        res.json({
            message: "Login successful",
            token
        })

    } catch (error) {

        res.status(500).json({
            message: "Server error",
            error: error.message
        })

    }

}
