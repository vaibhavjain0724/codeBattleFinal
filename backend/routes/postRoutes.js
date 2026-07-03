const express = require("express")
const router = express.Router()
const authMiddleware = require("../middleware/authMiddleware")
const { getPosts, createPost, addReply, deletePost } = require("../controllers/postController")

router.get("/", getPosts)
router.post("/", authMiddleware, createPost)
router.post("/:id/reply", authMiddleware, addReply)
router.delete("/:id", authMiddleware, deletePost)

module.exports = router
