import React from 'react';
import { useStore } from '../store/useStore';
import { Hash, Volume2, Settings, Mic, Headphones } from 'lucide-react';

export const ChannelList: React.FC = () => {
  const { servers, activeServerId, channels, activeChannelId, setActiveChannel, currentUser } = useStore();

  const activeServer = servers.find(s => s.id === activeServerId);
  const serverChannels = channels.filter(c => c.server_id === activeServerId);
  const textChannels = serverChannels.filter(c => c.type === 'text');
  const voiceChannels = serverChannels.filter(c => c.type === 'voice');

  if (!activeServer) return <div className="w-60 bg-discord-sidebar flex-shrink-0 flex flex-col hidden sm:flex"></div>;

  return (
    <div className="w-60 bg-discord-sidebar flex-shrink-0 flex flex-col h-screen overflow-hidden hidden sm:flex">
      <div className="h-12 shadow-md flex items-center px-4 font-bold text-white cursor-pointer hover:bg-discord-hover transition-colors border-b border-discord-divider">
        {activeServer.name}
      </div>

      <div className="flex-1 overflow-y-auto p-2 scrollbar-thin">
        {textChannels.length > 0 && (
          <div className="mb-4">
            <div className="text-discord-muted font-bold text-xs uppercase mb-1 px-2 flex items-center hover:text-discord-text cursor-pointer">
              <svg width="12" height="12" viewBox="0 0 24 24" className="mr-1 fill-current">
                <path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z"/>
              </svg>
              Text Channels
            </div>
            {textChannels.map(channel => (
              <div
                key={channel.id}
                onClick={() => setActiveChannel(channel.id)}
                className={`flex items-center px-2 py-1.5 rounded cursor-pointer group mb-[2px] ${
                  activeChannelId === channel.id
                    ? 'bg-discord-active text-white'
                    : 'text-discord-muted hover:bg-discord-hover hover:text-discord-text'
                }`}
              >
                <Hash size={20} className="mr-1.5 flex-shrink-0 text-discord-muted group-hover:text-discord-text" />
                <span className="truncate font-medium">{channel.name}</span>
              </div>
            ))}
          </div>
        )}

        {voiceChannels.length > 0 && (
          <div className="mb-4">
            <div className="text-discord-muted font-bold text-xs uppercase mb-1 px-2 flex items-center hover:text-discord-text cursor-pointer">
              <svg width="12" height="12" viewBox="0 0 24 24" className="mr-1 fill-current">
                <path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z"/>
              </svg>
              Voice Channels
            </div>
            {voiceChannels.map(channel => (
              <div
                key={channel.id}
                className="flex items-center px-2 py-1.5 rounded cursor-pointer group mb-[2px] text-discord-muted hover:bg-discord-hover hover:text-discord-text"
              >
                <Volume2 size={20} className="mr-1.5 flex-shrink-0" />
                <span className="truncate font-medium">{channel.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {currentUser && (
        <div className="h-14 bg-discord-server flex items-center px-2 py-1 flex-shrink-0">
          <div className="flex items-center hover:bg-discord-hover rounded p-1 cursor-pointer flex-1 min-w-0 mr-2">
            <img
              src={currentUser.avatar || `https://cdn.discordapp.com/embed/avatars/${parseInt(currentUser.discriminator) % 5}.png`}
              alt={currentUser.username}
              className="w-8 h-8 rounded-full mr-2"
            />
            <div className="truncate">
              <div className="text-white font-bold text-sm leading-tight truncate">{currentUser.username}</div>
              <div className="text-discord-muted text-xs leading-tight truncate">#{currentUser.discriminator}</div>
            </div>
          </div>

          <div className="flex text-discord-muted gap-1">
            <div className="p-1.5 hover:bg-discord-hover rounded cursor-pointer hover:text-discord-text">
              <Mic size={18} />
            </div>
            <div className="p-1.5 hover:bg-discord-hover rounded cursor-pointer hover:text-discord-text">
              <Headphones size={18} />
            </div>
            <div className="p-1.5 hover:bg-discord-hover rounded cursor-pointer hover:text-discord-text">
              <Settings size={18} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
