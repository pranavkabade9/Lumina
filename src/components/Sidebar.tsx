import { Home, Search, Library, Heart, PlusSquare, Music2 } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';

const navItems = [
  { icon: Home, label: 'Home', active: true },
  { icon: Search, label: 'Search' },
  { icon: Library, label: 'Library' },
];

const playlists = [
  'The Life of a Showgirl',
  'Chill Vibes',
  'Focus Flow',
  'Late Night Drive',
  'Workout Energy',
  'Acoustic Mornings'
];

export const Sidebar: React.FC = () => {
  return (
    <div className="w-64 h-full flex flex-col gap-8 p-6 border-r border-white/5 bg-black/20 backdrop-blur-xl">
      <div className="flex items-center gap-3 px-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
          <Music2 className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-bold font-display tracking-tight">Lumina</span>
      </div>

      <nav className="flex flex-col gap-2">
        {navItems.map((item) => (
          <motion.button
            key={item.label}
            whileHover={{ x: 4 }}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 ${
              item.active 
                ? 'bg-white/10 text-white shadow-xl shadow-black/20' 
                : 'text-white/50 hover:text-white hover:bg-white/5'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </motion.button>
        ))}
      </nav>

      <div className="flex flex-col gap-4">
        <span className="px-4 text-xs font-bold text-white/30 uppercase tracking-widest">Your Library</span>
        <div className="flex flex-col gap-1">
          <button className="flex items-center gap-4 px-4 py-2 text-white/50 hover:text-white transition-colors">
            <PlusSquare size={20} />
            <span className="font-medium">Create Playlist</span>
          </button>
          <button className="flex items-center gap-4 px-4 py-2 text-white/50 hover:text-white transition-colors">
            <Heart size={20} />
            <span className="font-medium">Liked Songs</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-2">
        <span className="px-4 text-xs font-bold text-white/30 uppercase tracking-widest mb-2">Playlists</span>
        {playlists.map((playlist) => (
          <button
            key={playlist}
            className="px-4 py-2 text-sm text-white/40 hover:text-white transition-colors text-left truncate"
          >
            {playlist}
          </button>
        ))}
      </div>
    </div>
  );
};
