/**
 * One-time migration: mark all existing users (created before OTP flow)
 * as verified so they can still log in.
 */
require("dotenv").config()
const mongoose = require("mongoose")
const User = require("../models/User")

async function migrate() {
    await mongoose.connect(process.env.MONGO_URI)
    console.log("Connected to MongoDB")

    const result = await User.updateMany(
        { isVerified: { $ne: true } },
        { $set: { isVerified: true, otp: null, otpExpiry: null } }
    )

    console.log(`✅ Marked ${result.modifiedCount} existing users as verified`)
    await mongoose.disconnect()
    process.exit(0)
}

migrate().catch(err => {
    console.error("Migration failed:", err)
    process.exit(1)
})
