const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");

const {
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/user.controllers");

// READ
router.get("/users", fetchUsers);

// CREATE
router.post("/users", upload.single("profilePic"), createUser);

// UPDATE
router.patch("/users/:id", updateUser);

// DELETE
router.delete("/users/:id", deleteUser);

module.exports = router;
