const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// REST Endpoints for initial data fetching
app.get('/api/initial-data', (req, res) => {
  try {
    const servers = db.prepare('SELECT * FROM servers').all();
    const channels = db.prepare('SELECT * FROM channels').all();
    const users = db.prepare('SELECT * FROM users').all();
    const roles = db.prepare('SELECT * FROM roles').all();
    const members = db.prepare('SELECT * FROM server_members').all();

    // Process messages with their reactions
    const rawMessages = db.prepare('SELECT * FROM messages ORDER BY timestamp ASC').all();
    const messages = rawMessages.map(msg => {
      const reactions = db.prepare('SELECT * FROM reactions WHERE message_id = ?').all(msg.id);
      return { ...msg, reactions };
    });

    res.json({
      servers,
      channels,
      users,
      roles,
      members,
      messages
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch initial data' });
  }
});

// Socket.io for real-time updates
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Send message
  socket.on('send_message', (data) => {
    const { id, channel_id, user_id, content } = data;
    try {
      const stmt = db.prepare('INSERT INTO messages (id, channel_id, user_id, content) VALUES (?, ?, ?, ?)');
      stmt.run(id, channel_id, user_id, content);

      const newMsg = db.prepare('SELECT * FROM messages WHERE id = ?').get(id);
      newMsg.reactions = []; // Empty initially

      io.emit('receive_message', newMsg);
    } catch (err) {
      console.error('Error saving message:', err);
    }
  });

  // Add reaction
  socket.on('add_reaction', (data) => {
    const { id, message_id, user_id, emoji } = data;
    try {
      // Check if reaction already exists
      const existing = db.prepare('SELECT * FROM reactions WHERE message_id = ? AND user_id = ? AND emoji = ?').get(message_id, user_id, emoji);

      if (!existing) {
        const stmt = db.prepare('INSERT INTO reactions (id, message_id, user_id, emoji) VALUES (?, ?, ?, ?)');
        stmt.run(id, message_id, user_id, emoji);

        const newReaction = db.prepare('SELECT * FROM reactions WHERE id = ?').get(id);
        io.emit('reaction_added', newReaction);
      }
    } catch (err) {
      console.error('Error adding reaction:', err);
    }
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Sapiy server running on port ${PORT}`);
});
