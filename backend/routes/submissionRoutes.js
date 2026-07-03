const express = require("express")
const router = express.Router()

const { runSubmission, submitSubmission } = require("../controllers/submissionController")
const authMiddleware = require("../middleware/authMiddleware")

router.post("/run", authMiddleware, runSubmission)

router.post("/submit", authMiddleware, submitSubmission)

module.exports = router