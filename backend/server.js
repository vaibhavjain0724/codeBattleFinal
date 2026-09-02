// Load environment variables from .env file
require("dotenv").config()

// Core imports
const express = require("express")
const cors = require("cors")
const rateLimit = require("express-rate-limit")

// Required for Socket.IO (Express alone is not enough)
const http = require("http")
const { Server } = require("socket.io")

// Route imports
const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const problemRoutes = require("./routes/problemRoutes")
const submissionRoutes = require("./routes/submissionRoutes")
const adminRoutes = require("./routes/adminRoutes")
const postRoutes = require("./routes/postRoutes")

// DB connection
const connectDB = require("./config/db")

// Socket handler
const handleSockets = require("./socket/roomSocket")

// Initialize express app
const app = express()
app.set("trust proxy", 1)

// Connect to MongoDB
connectDB()

// Middleware – whitelist origins from CORS_ORIGIN (supports comma-separated list)
const rawCors = process.env.CORS_ORIGIN || "https://code-battle-final.vercel.app,http://localhost:5173,http://localhost:5174,http://localhost:80,http://localhost,*"
const allowedOrigins = rawCors
    .split(",")
    .map(o => o.trim().replace(/\/+$/, "").replace(/^['"]|['"]$/g, ""))
    .filter(Boolean)

app.use(cors({
    origin: (origin, cb) => {
        // Allow requests with no origin (curl, mobile, server-to-server)
        if (!origin) return cb(null, true)

        const cleanOrigin = origin.replace(/\/+$/, "")

        if (
            allowedOrigins.includes("*") || 
            allowedOrigins.includes(cleanOrigin) || 
            cleanOrigin === "https://code-battle-final.vercel.app" || 
            cleanOrigin.endsWith(".vercel.app")
        ) {
            return cb(null, true)
        }

        console.warn(`[CORS Blocked] Request origin "${origin}" not in allowedOrigins:`, allowedOrigins)
        cb(null, false)
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"]
}))
app.use(express.json({ limit: "10mb" })) // increased limit for admin problem uploads

// ── Rate Limiting Setup ──────────────────────────────────────────────────────
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 150, // limit each IP to 150 requests per windowMs
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many requests from this IP, please try again after 15 minutes." }
})

const submissionLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 5, // limit each IP to 5 submissions/executions per minute
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many submissions/executions. Please wait a minute before trying again." }
})

// Apply global API rate limiter to all API routes
app.use("/api", apiLimiter)

// Apply specific rate limiter to submission/execution endpoints
app.use("/api/submissions", submissionLimiter)

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use("/api/problems", problemRoutes)
app.use("/api/submissions", submissionRoutes)
app.use("/api/admin", adminRoutes)
app.use("/api/posts", postRoutes)

// Basic test route
app.get("/", (req, res) => {
  res.send("CodeBattle API running")
})

/*
  We create an HTTP server manually instead of using app.listen()
  because Socket.IO needs access to the raw HTTP server
*/
const server = http.createServer(app)

/*
  Initialize Socket.IO
  - allows real-time communication
  - CORS set to allow frontend connection
*/
const io = new Server(server, {
  cors: {
    origin: (origin, callback) => {
      if (!origin) return callback(null, true)
      const cleanOrigin = origin.replace(/\/+$/, "")
      if (
        allowedOrigins.includes("*") || 
        allowedOrigins.includes(cleanOrigin) || 
        cleanOrigin === "https://code-battle-final.vercel.app" || 
        cleanOrigin.endsWith(".vercel.app")
      ) {
        return callback(null, true)
      }
      callback(null, false)
    },
    credentials: true
  }
})

/*
  Attach all socket logic (rooms, joins, chat, etc.)
*/
handleSockets(io)

// Start server
const PORT = process.env.PORT || 5001

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})