import React from 'react';
import { useStore } from '../store/useStore';

export const ServerList: React.FC = () => {
  const { servers, activeServerId, setActiveServer } = useStore();

  return (
    <div className="w-[72px] bg-discord-server flex flex-col items-center py-3 gap-2 overflow-y-auto flex-shrink-0">
      <div className="w-12 h-12 rounded-full bg-discord-sidebar hover:bg-discord-blue hover:rounded-2xl transition-all duration-200 cursor-pointer flex items-center justify-center text-white font-bold text-lg mb-2 relative group">
        <span className="w-1 h-0 bg-white absolute left-[-12px] rounded-r-lg group-hover:h-5 transition-all duration-200"></span>
        D
      </div>

      <div className="w-8 h-[2px] bg-discord-divider mb-2 rounded"></div>

      {servers.map(server => (
        <div
          key={server.id}
          onClick={() => setActiveServer(server.id)}
          className={`w-12 h-12 bg-discord-sidebar hover:bg-discord-blue hover:rounded-2xl transition-all duration-200 cursor-pointer flex items-center justify-center text-white font-bold text-lg relative group ${
            activeServerId === server.id ? 'rounded-2xl bg-discord-blue' : 'rounded-[24px]'
          }`}
        >
          <span className={`w-1 bg-white absolute left-[-12px] rounded-r-lg transition-all duration-200 ${
            activeServerId === server.id ? 'h-10' : 'h-0 group-hover:h-5'
          }`}></span>
          {server.icon ? (
            <img src={server.icon} alt={server.name} className={`w-full h-full object-cover ${activeServerId === server.id ? 'rounded-2xl' : 'rounded-[24px] group-hover:rounded-2xl'} transition-all duration-200`} />
          ) : (
            server.name.charAt(0)
          )}
        </div>
      ))}

      <div className="w-12 h-12 rounded-full bg-discord-sidebar hover:bg-green-500 hover:text-white hover:rounded-2xl transition-all duration-200 cursor-pointer flex items-center justify-center text-green-500 font-bold text-2xl mt-2">
        +
      </div>
    </div>
  );
};
