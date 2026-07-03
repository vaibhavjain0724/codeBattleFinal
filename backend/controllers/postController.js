const Post = require("../models/Post")

// GET /api/posts — list all posts (newest first)
exports.getPosts = async (req, res) => {
  try {
    const { tag } = req.query
    const filter = tag && tag !== "all" ? { tag } : {}
    const posts = await Post.find(filter).sort({ createdAt: -1 }).limit(50)
    res.json(posts)
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch posts" })
  }
}

// POST /api/posts — create a new post
exports.createPost = async (req, res) => {
  try {
    const { title, content, tag } = req.body
    if (!title || !content) return res.status(400).json({ error: "Title and content are required" })

    // Decode username from JWT
    const userId = req.user.userId || req.user.id
    const username = req.user.username || "Anonymous"

    const post = new Post({ userId, username, title, content: content.substring(0, 5000), tag: tag || "general" })
    await post.save()
    res.status(201).json(post)
  } catch (err) {
    res.status(500).json({ error: "Failed to create post: " + err.message })
  }
}

// POST /api/posts/:id/reply — add a reply
exports.addReply = async (req, res) => {
  try {
    const { content } = req.body
    if (!content) return res.status(400).json({ error: "Reply content is required" })

    const userId = req.user.userId || req.user.id
    const username = req.user.username || "Anonymous"

    const post = await Post.findById(req.params.id)
    if (!post) return res.status(404).json({ error: "Post not found" })

    post.replies.push({ userId, username, content: content.substring(0, 2000) })
    await post.save()
    res.json(post)
  } catch (err) {
    res.status(500).json({ error: "Failed to add reply" })
  }
}

// DELETE /api/posts/:id — delete own post
exports.deletePost = async (req, res) => {
  try {
    const userId = req.user.userId || req.user.id
    const post = await Post.findById(req.params.id)
    if (!post) return res.status(404).json({ error: "Post not found" })
    if (post.userId.toString() !== userId) return res.status(403).json({ error: "Not your post" })

    await Post.findByIdAndDelete(req.params.id)
    res.json({ message: "Post deleted" })
  } catch (err) {
    res.status(500).json({ error: "Failed to delete post" })
  }
}
