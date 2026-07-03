const Problem = require("../models/Problems")
const User = require("../models/User")

const problemSchema = require("../models/Problems")

// ── Add explanation field to the Problem examples schema ──
// (Already handled in the model, but ensure we have it)

exports.getAllProblems = async (req, res) => {
    try {
        const problems = await Problem.find().select("-testCases")
        // get all problems
        // hide testCases so users can't see them
        res.json(problems)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}


exports.getProblemById = async (req, res) => {
    try {
        const problem = await Problem.findById(req.params.id).select("-testCases")
        // Hide testCases from the client to prevent cheating

        if (!problem) {
            return res.status(404).json({ message: "Problem not found" })
        }

        res.json(problem)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}


exports.getProblemsByDifficulty = async (req, res) => {
    try {
        const difficulty = req.params.level
        const problems = await Problem.find({ difficulty }).select("-testCases")
        res.json(problems)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

exports.getAllTags = async (req, res) => {
    try {
        const tags = await Problem.aggregate([
            { $unwind: "$tags" },
            { $group: { _id: "$tags", count: { $sum: 1 } } },
            { $sort: { count: -1, _id: 1 } }
        ]);
        res.json(tags.map(t => ({ name: t._id, count: t.count })));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.getProblemsByTag = async (req, res) => {
    try {
        const tag = req.params.tag;
        const problems = await Problem.find({ tags: tag }).select("-testCases");
        res.json(problems);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}