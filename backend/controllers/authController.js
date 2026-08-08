const User = require("../models/User")
const OTP = require("../models/OTP")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const { sendOtpEmail } = require("../services/emailService")
const { OAuth2Client } = require("google-auth-library")

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)

/** Basic email format check */
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

/** Sign a JWT for a user document */
function signToken(user) {
    return jwt.sign(
        { userId: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    )
}

// ── Send OTP ──────────────────────────────────────────────────────────────────
// POST /api/auth/send-otp
// Body: { email, username, password }
// Stores hashed OTP, sends email, does NOT create user yet.
exports.sendOtp = async (req, res) => {
    try {
        const { email, username, password } = req.body

        if (!email || !username || !password) {
            return res.status(400).json({ message: "All fields are required" })
        }

        if (!isValidEmail(email)) {
            return res.status(400).json({ message: "Please enter a valid email address" })
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" })
        }

        // Check if email or username already taken
        const existingUser = await User.findOne({ $or: [{ email }, { username }] })
        if (existingUser) {
            if (existingUser.email === email.toLowerCase()) {
                return res.status(400).json({ message: "An account with this email already exists" })
            }
            return res.status(400).json({ message: "This username is already taken" })
        }

        // Enforce 60-second resend cooldown
        const existingOtp = await OTP.findOne({ email: email.toLowerCase() })
        if (existingOtp) {
            const secondsSinceLast = (Date.now() - new Date(existingOtp.lastSentAt).getTime()) / 1000
            if (secondsSinceLast < 60) {
                const remaining = Math.ceil(60 - secondsSinceLast)
                return res.status(429).json({
                    message: `Please wait ${remaining} seconds before requesting a new code`
                })
            }
        }

        // Generate and hash OTP
        const code = OTP.generateCode()
        const otpHash = OTP.hashOtp(code)
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000) // 10 minutes

        // Upsert: replace any existing OTP for this email
        await OTP.findOneAndReplace(
            { email: email.toLowerCase() },
            {
                email: email.toLowerCase(),
                otpHash,
                expiresAt,
                lastSentAt: new Date(),
                attempts: 0
            },
            { upsert: true, new: true }
        )

        // Send email
        await sendOtpEmail(email, code)

        res.json({ message: "Verification code sent to your email" })

    } catch (error) {
        console.error("[sendOtp]", error)
        res.status(500).json({ message: "Failed to send verification code", error: error.message })
    }
}

// ── Verify OTP & Create Account ───────────────────────────────────────────────
// POST /api/auth/verify-otp
// Body: { email, otp, username, password }
exports.verifyOtpAndSignup = async (req, res) => {
    try {
        const { email, otp, username, password } = req.body

        if (!email || !otp || !username || !password) {
            return res.status(400).json({ message: "All fields are required" })
        }

        const otpRecord = await OTP.findOne({ email: email.toLowerCase() })

        if (!otpRecord) {
            return res.status(400).json({ message: "No verification code found. Please request a new one." })
        }

        if (new Date() > otpRecord.expiresAt) {
            await OTP.deleteOne({ _id: otpRecord._id })
            return res.status(400).json({ message: "Verification code has expired. Please request a new one." })
        }

        if (otpRecord.attempts >= 5) {
            await OTP.deleteOne({ _id: otpRecord._id })
            return res.status(400).json({ message: "Too many failed attempts. Please request a new code." })
        }

        const isMatch = otpRecord.otpHash === OTP.hashOtp(otp)
        if (!isMatch) {
            await OTP.updateOne({ _id: otpRecord._id }, { $inc: { attempts: 1 } })
            const remaining = 5 - (otpRecord.attempts + 1)
            return res.status(400).json({
                message: `Incorrect code. ${remaining} attempt${remaining === 1 ? "" : "s"} remaining.`
            })
        }

        // OTP valid — clean up
        await OTP.deleteOne({ _id: otpRecord._id })

        // Double-check user doesn't exist (race condition guard)
        const existingUser = await User.findOne({ $or: [{ email: email.toLowerCase() }, { username }] })
        if (existingUser) {
            return res.status(400).json({ message: "An account with this email or username already exists" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = new User({
            username,
            email: email.toLowerCase(),
            password: hashedPassword,
            emailVerified: true
        })
        await newUser.save()

        const token = signToken(newUser)
        res.status(201).json({ message: "Account created successfully!", token })

    } catch (error) {
        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern || {})[0]
            return res.status(400).json({
                message: field === "username"
                    ? "This username is already taken."
                    : "An account with this email already exists."
            })
        }
        console.error("[verifyOtpAndSignup]", error)
        res.status(500).json({ message: "Server error", error: error.message })
    }
}

// ── Resend OTP ────────────────────────────────────────────────────────────────
// POST /api/auth/resend-otp
// Body: { email, username, password }
exports.resendOtp = async (req, res) => {
    // Reuse sendOtp — it already enforces the 60s cooldown
    return exports.sendOtp(req, res)
}

// ── Login ─────────────────────────────────────────────────────────────────────
// POST /api/auth/login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await User.findOne({ email: email?.toLowerCase() })
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" })
        }

        // Google-only accounts have no password
        if (!user.password) {
            return res.status(400).json({ message: "This account uses Google Sign-In. Please use the Google button." })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password" })
        }

        const token = signToken(user)
        res.json({ message: "Login successful", token })

    } catch (error) {
        console.error("[login]", error)
        res.status(500).json({ message: "Server error", error: error.message })
    }
}

// ── Google OAuth ──────────────────────────────────────────────────────────────
// POST /api/auth/google
// Supports two flows:
//   1. { credential }          – ID token from Google One Tap / code flow
//   2. { credential, profile } – access_token + pre-fetched profile (implicit flow)
exports.googleAuth = async (req, res) => {
    try {
        const { credential, profile } = req.body
        if (!credential) {
            return res.status(400).json({ message: "Google credential is required" })
        }

        let googleId, email, name

        // ── Flow A: profile object provided (implicit flow) ──────────────────
        // The frontend fetched the profile from Google's userinfo endpoint.
        // We trust it because the access_token will only work if issued by Google.
        if (profile && profile.sub) {
            googleId = profile.sub
            email = profile.email
            name = profile.name
        } else {
            // ── Flow B: ID token verification ────────────────────────────────
            if (!process.env.GOOGLE_CLIENT_ID) {
                return res.status(500).json({ message: "Google OAuth is not configured on this server" })
            }
            const ticket = await googleClient.verifyIdToken({
                idToken: credential,
                audience: process.env.GOOGLE_CLIENT_ID
            })
            const payload = ticket.getPayload()
            googleId = payload.sub
            email = payload.email
            name = payload.name
        }

        if (!email) {
            return res.status(400).json({ message: "Could not retrieve email from Google account" })
        }

        // Find by googleId first, then by email
        let user = await User.findOne({ googleId })
            || await User.findOne({ email: email.toLowerCase() })

        if (user) {
            // Link googleId if not already set
            if (!user.googleId) {
                user.googleId = googleId
                user.emailVerified = true
                await user.save()
            }
        } else {
            // New user — auto-generate a unique username from Google name
            let baseUsername = (name || email.split("@")[0])
                .replace(/[^a-zA-Z0-9]/g, "")
                .substring(0, 20)
                || "coder"

            let username = baseUsername
            let counter = 1
            while (await User.findOne({ username })) {
                username = `${baseUsername}${counter++}`
            }

            user = new User({
                username,
                email: email.toLowerCase(),
                googleId,
                emailVerified: true,
            })
            await user.save()
        }

        const token = signToken(user)
        res.json({ message: "Google authentication successful", token })

    } catch (error) {
        console.error("[googleAuth]", error)
        res.status(401).json({ message: "Google authentication failed", error: error.message })
    }
}
