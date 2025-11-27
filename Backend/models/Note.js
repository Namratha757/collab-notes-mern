import mongoose from "mongoose";

const sharedSchema = {
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  role: { type: String, enum: ["viewer", "editor"], default: "viewer" }
};

const noteSchema = new mongoose.Schema({
  title: String,
  content: String,
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  sharedWith: [sharedSchema]
});

export default mongoose.model("Note", noteSchema);
