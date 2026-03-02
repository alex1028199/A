const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'sapiy.db'), { verbose: console.log });

// Enable foreign keys
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Initialize tables
const initDB = () => {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT NOT NULL,
      avatar TEXT,
      discriminator TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS servers (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      icon TEXT,
      owner_id TEXT NOT NULL,
      FOREIGN KEY (owner_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS channels (
      id TEXT PRIMARY KEY,
      server_id TEXT NOT NULL,
      name TEXT NOT NULL,
      type TEXT NOT NULL, -- 'text' or 'voice'
      FOREIGN KEY (server_id) REFERENCES servers(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS roles (
      id TEXT PRIMARY KEY,
      server_id TEXT NOT NULL,
      name TEXT NOT NULL,
      color TEXT NOT NULL,
      FOREIGN KEY (server_id) REFERENCES servers(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS server_members (
      user_id TEXT NOT NULL,
      server_id TEXT NOT NULL,
      role_id TEXT,
      PRIMARY KEY (user_id, server_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (server_id) REFERENCES servers(id) ON DELETE CASCADE,
      FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY,
      channel_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      content TEXT NOT NULL,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (channel_id) REFERENCES channels(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS reactions (
      id TEXT PRIMARY KEY,
      message_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      emoji TEXT NOT NULL,
      FOREIGN KEY (message_id) REFERENCES messages(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);
};

// Seed initial data to ensure the app works out of the box without mock data on frontend
const seedDB = () => {
  const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get();

  if (userCount.count === 0) {
    console.log('Seeding database...');

    // Seed Users
    const insertUser = db.prepare('INSERT INTO users (id, username, avatar, discriminator) VALUES (?, ?, ?, ?)');
    insertUser.run('u1', 'Jules', 'https://cdn.discordapp.com/embed/avatars/0.png', '0001');
    insertUser.run('u2', 'Wumpus', 'https://cdn.discordapp.com/embed/avatars/1.png', '0002');

    // Seed Servers
    const insertServer = db.prepare('INSERT INTO servers (id, name, icon, owner_id) VALUES (?, ?, ?, ?)');
    insertServer.run('s1', 'Sapiy Official', null, 'u1');

    // Seed Roles
    const insertRole = db.prepare('INSERT INTO roles (id, server_id, name, color) VALUES (?, ?, ?, ?)');
    insertRole.run('r1', 's1', 'Admin', '#e74c3c');
    insertRole.run('r2', 's1', 'Member', '#3498db');

    // Seed Members
    const insertMember = db.prepare('INSERT INTO server_members (user_id, server_id, role_id) VALUES (?, ?, ?)');
    insertMember.run('u1', 's1', 'r1');
    insertMember.run('u2', 's1', 'r2');

    // Seed Channels
    const insertChannel = db.prepare('INSERT INTO channels (id, server_id, name, type) VALUES (?, ?, ?, ?)');
    insertChannel.run('c1', 's1', 'general', 'text');
    insertChannel.run('c2', 's1', 'voice-chat', 'voice');

    // Seed Messages
    const insertMessage = db.prepare('INSERT INTO messages (id, channel_id, user_id, content) VALUES (?, ?, ?, ?)');
    insertMessage.run('m1', 'c1', 'u1', 'Welcome to Sapiy! A Discord 2015 recreation.');
    insertMessage.run('m2', 'c1', 'u2', 'Wow, it looks just like the old days!');

    // Seed Reactions
    const insertReaction = db.prepare('INSERT INTO reactions (id, message_id, user_id, emoji) VALUES (?, ?, ?, ?)');
    insertReaction.run('re1', 'm1', 'u2', '🔥');

    console.log('Seeding complete.');
  }
};

initDB();
seedDB();

module.exports = db;
