import React from 'react';
import { useStore } from '../store/useStore';

export const MemberList: React.FC = () => {
  const { activeServerId, members, users, roles } = useStore();

  if (!activeServerId) return <div className="w-60 bg-discord-sidebar flex-shrink-0 hidden lg:flex"></div>;

  const serverMembers = members.filter(m => m.server_id === activeServerId);
  const serverRoles = roles.filter(r => r.server_id === activeServerId);

  // Group members by role
  const groupedMembers: Record<string, { role: any, members: any[] }> = {};

  serverRoles.forEach(role => {
    groupedMembers[role.id] = { role, members: [] };
  });

  groupedMembers['online'] = { role: { name: 'Online', color: '#8e9297' }, members: [] };

  serverMembers.forEach(member => {
    const user = users[member.user_id];
    if (user) {
      if (member.role_id && groupedMembers[member.role_id]) {
        groupedMembers[member.role_id].members.push(user);
      } else {
        groupedMembers['online'].members.push(user);
      }
    }
  });

  // Filter out empty groups
  const sortedGroups = Object.values(groupedMembers).filter(g => g.members.length > 0);

  return (
    <div className="w-60 bg-discord-sidebar flex-shrink-0 flex flex-col h-screen overflow-y-auto scrollbar-thin hidden lg:flex">
      <div className="py-4 px-2">
        {sortedGroups.map((group, idx) => (
          <div key={idx} className="mb-6">
            <h3 className="text-xs font-bold uppercase text-discord-muted mb-1 px-2 tracking-wider">
              {group.role.name} — {group.members.length}
            </h3>

            {group.members.map(user => (
              <div
                key={user.id}
                className="flex items-center px-2 py-1.5 rounded cursor-pointer hover:bg-discord-hover group"
              >
                <div className="relative mr-3">
                  <img
                    src={user.avatar || `https://cdn.discordapp.com/embed/avatars/${parseInt(user.discriminator) % 5}.png`}
                    alt={user.username}
                    className="w-8 h-8 rounded-full"
                  />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-discord-sidebar"></div>
                </div>

                <span className="font-medium truncate group-hover:underline" style={{ color: group.role.color }}>
                  {user.username}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
