const Post = require("../models/post.models");

const fetchPosts = async (req, res) => {
  try {
    const { author } = req.query;
    const posts = await Post.find({ author });

    res.json({
      status: "SUCCESS",
      data: posts,
    });
  } catch (error) {
    res.status(500).json({
      status: "FAILED",
      message: "Something went wrong",
    });
  }
};

const createPost = async (req, res) => {
  try {
    const { username, email, fullName, bio } = req.body;

    await User.create({
      username,
      email,
      fullName,
      bio,
      profilePic: `/uploads/${req.file.filename}`,
    });

    res.json({
      status: "SUCCESS",
      message: "User created successfully!",
    });
  } catch (error) {
    res.status(500).json({
      status: "FAILED",
      error,
    });
  }
};

const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { fullName, bio } = req.body;
    await User.findByIdAndUpdate(id, { fullName, bio });

    res.json({
      status: "SUCCESS",
      message: "User updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: "FAILED",
      error,
    });
  }
};

const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);

    res.json({
      status: "SUCCESS",
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: "FAILED",
      error,
    });
  }
};

module.exports = {
  fetchPosts,
  createPost,
  updatePost,
  deletePost,
};
