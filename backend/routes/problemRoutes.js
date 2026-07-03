const express = require("express")
const router = express.Router()

const {
    getAllProblems,
    getProblemById,
    getProblemsByDifficulty,
    getAllTags,
    getProblemsByTag
} = require("../controllers/problemController")

router.get("/", getAllProblems)

router.get("/difficulty/:level", getProblemsByDifficulty)

router.get("/tags", getAllTags)

router.get("/tag/:tag", getProblemsByTag)

router.get("/:id", getProblemById)

module.exports = router