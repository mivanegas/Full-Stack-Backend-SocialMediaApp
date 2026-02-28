const express = require("express");
const router = express.Router();

const {
  fetchComments,
  createComment,
  updateComment,
  deleteComment,
} = require("../controllers/comment.controllers");

// READ
router.get("/comments", fetchComments);

// CREATE
router.post("/comments", createComment);

// UPDATE
router.patch("/comments/:id", updateComment);

// DELETE
router.delete("/comments/:id", deleteComment);

module.exports = router;
