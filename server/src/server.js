const http = require('http');
const { Server } = require('socket.io');
const app = require('./app');

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' } // Adjust for production
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  // Handle real-time events, e.g., route updates
  socket.on('updateRoute', (data) => {
    io.emit('routeUpdated', data); // Broadcast to clients
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));