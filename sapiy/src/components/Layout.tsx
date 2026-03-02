import React, { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { ServerList } from './ServerList';
import { ChannelList } from './ChannelList';
import { MessageArea } from './MessageArea';
import { MemberList } from './MemberList';

export const Layout: React.FC = () => {
  const { init, servers } = useStore();

  useEffect(() => {
    init();
  }, [init]);

  if (servers.length === 0) {
    return <div className="flex h-screen items-center justify-center bg-discord-bg text-white text-2xl font-bold">Connecting...</div>;
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-discord-bg text-discord-text text-sm">
      <ServerList />
      <ChannelList />
      <MessageArea />
      <MemberList />
    </div>
  );
};
