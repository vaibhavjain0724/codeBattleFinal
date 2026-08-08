const mongoose = require("mongoose")
const crypto = require("crypto")

// ── OTP Schema ───────────────────────────────────────────────────────────────
// Each document holds a hashed OTP for one email address.
// MongoDB TTL index automatically deletes expired documents.
const otpSchema = new mongoose.Schema({

    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
        index: true
    },

    // SHA-256 hash of the 6-digit OTP (never store plain text)
    otpHash: {
        type: String,
        required: true
    },

    // When this OTP expires (10 minutes)
    expiresAt: {
        type: Date,
        required: true,
        // TTL: MongoDB auto-deletes document when expiresAt is reached
        index: { expireAfterSeconds: 0 }
    },

    // Timestamp of last send – used to enforce 60-second resend cooldown
    lastSentAt: {
        type: Date,
        default: Date.now
    },

    // How many failed attempts on this OTP (lock out after 5)
    attempts: {
        type: Number,
        default: 0
    }

}, { timestamps: false })

// ── Helper: hash a plain-text OTP ────────────────────────────────────────────
otpSchema.statics.hashOtp = (otp) =>
    crypto.createHash("sha256").update(String(otp)).digest("hex")

// ── Helper: generate a secure 6-digit numeric OTP ────────────────────────────
otpSchema.statics.generateCode = () => {
    // Produce a cryptographically random integer in [100000, 999999]
    const buf = crypto.randomBytes(3)
    const num = (buf[0] << 16 | buf[1] << 8 | buf[2]) % 900000 + 100000
    return String(num)
}

const OTP = mongoose.model("OTP", otpSchema)

module.exports = OTP
