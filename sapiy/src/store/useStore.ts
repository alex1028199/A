import { create } from 'zustand';
import { io, Socket } from 'socket.io-client';

export type User = {
  id: string;
  username: string;
  avatar: string | null;
  discriminator: string;
};

export type Server = {
  id: string;
  name: string;
  icon: string | null;
  owner_id: string;
};

export type Channel = {
  id: string;
  server_id: string;
  name: string;
  type: 'text' | 'voice';
};

export type Role = {
  id: string;
  server_id: string;
  name: string;
  color: string;
};

export type Member = {
  user_id: string;
  server_id: string;
  role_id: string | null;
};

export type Reaction = {
  id: string;
  message_id: string;
  user_id: string;
  emoji: string;
};

export type Message = {
  id: string;
  channel_id: string;
  user_id: string;
  content: string;
  timestamp: string;
  reactions: Reaction[];
};

interface StoreState {
  socket: Socket | null;
  currentUser: User | null;
  users: Record<string, User>;
  servers: Server[];
  activeServerId: string | null;
  channels: Channel[];
  activeChannelId: string | null;
  roles: Role[];
  members: Member[];
  messages: Message[];

  init: () => Promise<void>;
  setActiveServer: (id: string) => void;
  setActiveChannel: (id: string) => void;
  sendMessage: (content: string) => void;
  addReaction: (messageId: string, emoji: string) => void;
  receiveMessage: (message: Message) => void;
  receiveReaction: (reaction: Reaction) => void;
  setCurrentUser: (userId: string) => void;
}

export const useStore = create<StoreState>((set, get) => ({
  socket: null,
  currentUser: null,
  users: {},
  servers: [],
  activeServerId: null,
  channels: [],
  activeChannelId: null,
  roles: [],
  members: [],
  messages: [],

  init: async () => {
    try {
      const res = await fetch('http://localhost:3001/api/initial-data');
      const data = await res.json();

      const usersMap: Record<string, User> = {};
      data.users.forEach((u: User) => { usersMap[u.id] = u; });

      const socket = io('http://localhost:3001');

      socket.on('receive_message', (msg: Message) => {
        get().receiveMessage(msg);
      });

      socket.on('reaction_added', (reaction: Reaction) => {
        get().receiveReaction(reaction);
      });

      // Find first text channel in first server
      const firstServer = data.servers[0];
      const firstChannel = data.channels.find((c: Channel) => c.server_id === firstServer?.id && c.type === 'text');

      set({
        socket,
        users: usersMap,
        servers: data.servers,
        channels: data.channels,
        roles: data.roles,
        members: data.members,
        messages: data.messages,
        currentUser: usersMap['u1'], // Default to u1 "Jules"
        activeServerId: firstServer?.id || null,
        activeChannelId: firstChannel?.id || null,
      });

    } catch (error) {
      console.error('Failed to initialize store:', error);
    }
  },

  setActiveServer: (id) => {
    const { channels } = get();
    const firstTextChannel = channels.find(c => c.server_id === id && c.type === 'text');
    set({ activeServerId: id, activeChannelId: firstTextChannel?.id || null });
  },

  setActiveChannel: (id) => set({ activeChannelId: id }),

  setCurrentUser: (userId) => {
    const user = get().users[userId];
    if (user) set({ currentUser: user });
  },

  sendMessage: (content) => {
    const { socket, activeChannelId, currentUser } = get();
    if (!socket || !activeChannelId || !currentUser) return;

    socket.emit('send_message', {
      id: Math.random().toString(36).substring(2, 9),
      channel_id: activeChannelId,
      user_id: currentUser.id,
      content
    });
  },

  addReaction: (messageId, emoji) => {
    const { socket, currentUser } = get();
    if (!socket || !currentUser) return;

    socket.emit('add_reaction', {
      id: Math.random().toString(36).substring(2, 9),
      message_id: messageId,
      user_id: currentUser.id,
      emoji
    });
  },

  receiveMessage: (message) => {
    set((state) => ({ messages: [...state.messages, message] }));
  },

  receiveReaction: (reaction) => {
    set((state) => ({
      messages: state.messages.map(msg =>
        msg.id === reaction.message_id
          ? { ...msg, reactions: [...msg.reactions, reaction] }
          : msg
      )
    }));
  }
}));
