import express from "express";
import Post from "../models/Post.js";

const router = express.Router();

// ✅ GET all posts
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find();
    res.json(posts);
  } catch (error) {
    console.error("❌ Error fetching posts:", error.message);
    res.status(500).json({ message: error.message });
  }
});

// ✅ POST a new post
router.post("/", async (req, res) => {
  console.log("📩 Received POST request to /api/posts");
  console.log("📦 Request body:", req.body); // 👈 This shows what frontend sends

  try {
    const { title, description, location } = req.body;

    // Validate inputs
    if (!title || !description || !location) {
      console.warn("⚠️ Missing one or more required fields");
      return res.status(400).json({ message: "All fields are required" });
    }

    const newPost = new Post({ title, description, location });
    const savedPost = await newPost.save();

    console.log("✅ New post saved:", savedPost);
    res.status(201).json(savedPost);
  } catch (error) {
    console.error("❌ Error in POST /api/posts:", error.message);
    res.status(500).json({ message: error.message });
  }
});

export default router;
