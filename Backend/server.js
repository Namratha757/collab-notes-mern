import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import connectDB from "./config/db.js";

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  socket.on("join-note", (noteId) => {
    socket.join(noteId);
  });

  socket.on("edit-note", (data) => {
    socket.to(data.noteId).emit("note-updated", data.content);
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});
