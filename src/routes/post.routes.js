const express = require("express");
const router = express.Router();

const {
  fetchPosts,
  createPost,
  updatePost,
  deletePost,
  togglePostLike,
} = require("../controllers/post.controllers");

// READ
router.get("/posts", fetchPosts);

// CREATE
router.post("/posts", createPost);

// UPDATE
router.patch("/posts/:id", updatePost);

// DELETE
router.delete("/posts/:id", deletePost);

// For Likes
router.post("/posts/:id/like-toggle", togglePostLike);

module.exports = router;
