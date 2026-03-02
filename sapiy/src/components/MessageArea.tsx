import React, { useEffect, useRef, useState } from 'react';
import { useStore } from '../store/useStore';
import { MessageItem } from './MessageItem';
import { Hash, PlusCircle, Gift, Smile, Search, Bell, Pin, Users } from 'lucide-react';

export const MessageArea: React.FC = () => {
  const { channels, activeChannelId, messages, sendMessage } = useStore();
  const [content, setContent] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeChannel = channels.find(c => c.id === activeChannelId);
  const channelMessages = messages.filter(m => m.channel_id === activeChannelId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView();
  }, [channelMessages]);

  if (!activeChannel) return <div className="flex-1 bg-discord-bg flex items-center justify-center text-discord-muted">No channel selected</div>;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      sendMessage(content.trim());
      setContent('');
    }
  };

  return (
    <div className="flex-1 bg-discord-bg flex flex-col h-screen min-w-0">
      {/* Header */}
      <div className="h-12 border-b border-discord-server shadow-sm flex items-center justify-between px-4 flex-shrink-0 bg-discord-bg">
        <div className="flex items-center text-white font-bold text-lg cursor-pointer">
          <Hash size={24} className="text-discord-muted mr-2" />
          {activeChannel.name}
        </div>

        <div className="flex items-center text-discord-muted gap-4">
          <Bell size={20} className="hover:text-white cursor-pointer" />
          <Pin size={20} className="hover:text-white cursor-pointer" />
          <Users size={20} className="hover:text-white cursor-pointer" />
          <div className="bg-discord-server rounded px-2 py-1 flex items-center w-36 overflow-hidden">
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent outline-none text-sm text-white w-full"
            />
            <Search size={14} />
          </div>
          <span className="text-xl hover:text-white cursor-pointer -mt-1">@</span>
          <span className="text-xl hover:text-white cursor-pointer -mt-1">?</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col scrollbar-thin">
        <div className="mt-auto mb-4">
          <div className="w-16 h-16 rounded-full bg-discord-sidebar flex items-center justify-center text-white mb-4">
            <Hash size={40} />
          </div>
          <h1 className="text-white text-3xl font-bold mb-2">Welcome to #{activeChannel.name}!</h1>
          <p className="text-discord-muted text-lg mb-6">This is the start of the #{activeChannel.name} channel.</p>
          <hr className="border-discord-divider mb-6" />
        </div>

        {channelMessages.map(msg => (
          <MessageItem key={msg.id} message={msg} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-4 pb-6 pt-2 flex-shrink-0">
        <form onSubmit={handleSend} className="bg-discord-hover rounded-lg flex items-center px-4 py-2.5">
          <PlusCircle size={24} className="text-discord-muted hover:text-discord-text cursor-pointer mr-4 flex-shrink-0" />
          <input
            type="text"
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder={`Message #${activeChannel.name}`}
            className="flex-1 bg-transparent outline-none text-white font-normal"
          />
          <div className="flex text-discord-muted gap-3 ml-2 flex-shrink-0">
            <Gift size={24} className="hover:text-discord-text cursor-pointer" />
            <span className="font-bold text-lg hover:text-discord-text cursor-pointer">GIF</span>
            <Smile size={24} className="hover:text-discord-text cursor-pointer" />
          </div>
        </form>
      </div>
    </div>
  );
};
