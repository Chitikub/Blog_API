const express = require("express");
const router = express.Router();
const postController = require("../controllers/post.controller");
const authJwt = require("../Middleware/authCT.middleware.js");
// Create
// POST http://localhost:5000/api/v1/post/
router.post("/", [authJwt.verifyToken], postController.createPost);

// Get all
// GET http://localhost:5000/api/v1/post/
router.get("/", postController.getPost);

// Get post by id
// GET http://localhost:5000/api/v1/post/1
router.get("/:id", postController.getById);

// Get post by AuthorId
// GET http://localhost:5000/api/v1/post/author/1
router.get("/author/:id", postController.getByAuthorId);

// Update
// http://localhost:5000/api/v1/post/update
router.put("/update/:id", [authJwt.verifyToken], postController.upDatePost);

// delete
// http://localhost:5000/api/v1/post/delete
router.delete("/delete/:id", [authJwt.verifyToken], postController.deletePost);

module.exports = router;
