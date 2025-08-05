import { Server } from 'socket.io';
import http from "http";
import express from 'express';

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173"],
    methods: ["GET", "POST"],
    credentials: true
  },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("send msg", (data) => {
    console.log("Message received from client:", data);

    const { sender, receiver } = data;
    if (!sender || !receiver) {
      return console.error("Sender or receiver missing in data:", data);
    }

    // Send to sender
    socket.emit("receive msg", data);
    // Broadcast to other users
    socket.broadcast.emit("receive msg", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

export { io, app, server };
