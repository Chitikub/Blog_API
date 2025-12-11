const mongoose = require ("mongoose");
const {Schema, model} = mongoose;

const PostSchema = model({
  Title: { type: String, require: true },
  Summary: { type: String, require: true },
  Content: { type: String, require: true },
  Cover: { type: String, require: true },
  author: { type: Schema.Types.ObjectId, ref: "User", required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
},
{
  timestamps:true,
});

const PostModel = model("Post".PostSchema);
module.exports = PostModel;