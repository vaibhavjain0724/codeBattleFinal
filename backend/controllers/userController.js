const User = require("../models/User")

exports.getProfile = async (req, res) => {
    try {
        const userId = req.user.userId || req.user.id
        const user = await User.findById(userId).select("-password")

        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        res.json(user)
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        })
    }
}

// GET /api/users/leaderboard — top 10 users by rating (public)
exports.getLeaderboard = async (req, res) => {
    try {
        const users = await User.find()
            .select("username rating wins losses totalSolved currentStreak maxStreak")
            .sort({ rating: -1 })
            .limit(10)

        res.json(users)
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch leaderboard",
            error: error.message
        })
    }
}

// GET /api/users/streak — current user's streak data
exports.getStreak = async (req, res) => {
    try {
        const userId = req.user.userId || req.user.id
        const user = await User.findById(userId).select(
            "currentStreak maxStreak lastSolvedDate solveHistory totalSolved"
        )

        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        res.json(user)
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch streak data",
            error: error.message
        })
    }
}