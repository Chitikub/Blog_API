const PostModel = require("../models/Post");

exports.createPost = async (req, res) => {
  const { title, summary, content, cover } = req.body;
  const authorId = req.authorId; // ดึงมาจาก Token

  if (!title || !summary || !content || !cover) {
    return res.status(400).send({ message: "Please provide all fields" });
  }

  try {
    const postDoc = await PostModel.create({
      title,
      summary,
      content,
      cover,
      author: authorId,
    });
    res.send({ message: "Create post Successfully", data: postDoc });
  } catch (error) {
    res.status(500).send({ message: "create post error" });
  }
};

exports.getPost = async (req, res) => {
  try {
    const posts = await PostModel.find()
      .populate("author", ["username"])
      .sort({ createdAt: -1 })
      .limit(20);

    if (!posts || posts.length === 0) {
      return res.status(404).json({ message: "No posts found" });
    }
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: "Get all posts error" });
  }
};

exports.getById = async (req, res) => {
  const { id } = req.params;
  try {
    const post = await PostModel.findById(id).populate("author", ["username"]);
    if (!post) {
      return res.status(404).send({ message: "Post not found" });
    }
    res.send(post);
  } catch (error) {
    res.status(500).send({ message: "Get post error" });
  }
};

exports.getByAuthorId = async (req, res) => {
  const { id } = req.params;
  try {
    const posts = await PostModel.find({ author: id }).populate("author", [
      "username",
    ]);
    if (!posts) {
      return res.status(404).send({ message: "Post not found" });
    }
    res.send(posts);
  } catch (error) {
    res.status(500).send({ message: "Get post by author error" });
  }
};

exports.upDatePost = async (req, res) => {
  const { id } = req.params;
  const { title, summary, content, cover } = req.body;
  const authorId = req.authorId; // ดึงมาจาก Token

  try {
    const updatedPost = await PostModel.findOneAndUpdate(
      { _id: id, author: authorId }, // เช็คทั้ง ID โพสต์ และต้องเป็นเจ้าของโพสต์เท่านั้น
      { title, summary, content, cover },
      { new: true }
    );

    if (!updatedPost) {
      return res.status(403).send({
        message: "Post not found or you are not authorized to edit this post",
      });
    }

    res.send({ message: "Post is Updated successfully", data: updatedPost });
  } catch (error) {
    return res.status(500).send({ message: "Update post error" });
  }
};

exports.deletePost = async (req, res) => {
  const { id } = req.params;
  const authorId = req.authorId; // ดึงมาจาก Token

  try {
    const postDoc = await PostModel.findOneAndDelete({
      _id: id,
      author: authorId, // เช็คว่าคนที่ลบคือเจ้าของโพสต์จริงๆ
    });

    if (!postDoc) {
      return res.status(403).send({
        message: "Cannot delete this post (Not found or Unauthorized)",
      });
    }

    res.send({ message: "Post is Deleted successfully" });
  } catch (error) {
    return res.status(500).send({ message: "Delete post error" });
  }
};
