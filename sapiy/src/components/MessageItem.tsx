import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import type { Message } from '../store/useStore';
import { SmilePlus } from 'lucide-react';
import { format } from 'date-fns';

interface MessageItemProps {
  message: Message;
}

export const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  const { users, members, roles, addReaction } = useStore();
  const [hovered, setHovered] = useState(false);

  const user = users[message.user_id];
  if (!user) return null;

  const member = members.find(m => m.user_id === message.user_id);
  const role = member?.role_id ? roles.find(r => r.id === member.role_id) : null;
  const nameColor = role?.color || '#ffffff';

  const avatar = user.avatar || `https://cdn.discordapp.com/embed/avatars/${parseInt(user.discriminator) % 5}.png`;
  const time = new Date(message.timestamp);
  const isToday = new Date().toDateString() === time.toDateString();
  const timeStr = isToday ? `Today at ${format(time, 'h:mm a')}` : format(time, 'MM/dd/yyyy');

  const handleAddReaction = () => {
    const emojis = ['👍', '👎', '😄', '🎉', '😕', '❤️', '🔥', '👀'];
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
    addReaction(message.id, randomEmoji);
  };

  const reactionCounts = message.reactions.reduce((acc, curr) => {
    acc[curr.emoji] = (acc[curr.emoji] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div
      className={`group px-4 py-1 hover:bg-[#32353b] relative flex items-start gap-4 -ml-4 -mr-4 ${hovered ? 'bg-[#32353b]' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img src={avatar} alt={user.username} className="w-10 h-10 rounded-full cursor-pointer hover:opacity-80 flex-shrink-0 mt-1" />

      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2">
          <span className="font-medium cursor-pointer hover:underline truncate" style={{ color: nameColor }}>
            {user.username}
          </span>
          <span className="text-xs text-discord-muted ml-1 flex-shrink-0">{timeStr}</span>
        </div>

        <div className="text-discord-text whitespace-pre-wrap break-words">{message.content}</div>

        {message.reactions.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-1">
            {Object.entries(reactionCounts).map(([emoji, count]) => (
              <div
                key={emoji}
                className="bg-discord-sidebar hover:bg-discord-hover border border-discord-divider rounded px-1.5 py-0.5 flex items-center gap-1.5 cursor-pointer"
                onClick={() => addReaction(message.id, emoji)}
              >
                <span className="text-sm">{emoji}</span>
                <span className="text-xs font-bold text-discord-muted">{count}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {hovered && (
        <div className="absolute right-4 -top-4 bg-discord-bg border border-discord-divider rounded-md shadow-md flex items-center overflow-hidden">
          <div
            className="p-2 hover:bg-discord-hover cursor-pointer text-discord-muted hover:text-discord-text flex items-center justify-center"
            onClick={handleAddReaction}
            title="Add Reaction"
          >
            <SmilePlus size={20} />
          </div>
        </div>
      )}
    </div>
  );
};
