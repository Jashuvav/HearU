// Simple Node.js signaling server for WebRTC (using socket.io)
import express from 'express';
import http from 'http';
import { Server } from 'socket.io';

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join', (room) => {
    socket.join(room);
    socket.to(room).emit('peer-joined', socket.id);
  });

  socket.on('signal', ({ room, data }) => {
    socket.to(room).emit('signal', { sender: socket.id, data });
  });

  socket.on('chat-message', ({ room, msg }) => {
    socket.to(room).emit('chat-message', msg);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Signaling server running on port ${PORT}`);
});
