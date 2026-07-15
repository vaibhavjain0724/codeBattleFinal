const User = require("../models/User")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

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

        // Check if user already exists
        const existingUser = await User.findOne({ email })

        if (existingUser) {
            return res.status(400).json({ message: "An account with this email already exists" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = new User({
            username,
            email,
            password: hashedPassword,
        })

        await newUser.save()

        // Generate JWT token so user is logged in immediately after signup
        const token = jwt.sign(
            { userId: newUser._id, username: newUser.username },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        )

        res.status(201).json({
            message: "Account created successfully!",
            token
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
