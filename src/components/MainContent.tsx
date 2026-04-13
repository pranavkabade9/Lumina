import { Play, Heart, MoreHorizontal, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';
import { MOCK_SONGS } from '../constants';
import { Song } from '../types';
import { GlassCard } from './GlassCard';

interface MainContentProps {
  onSongSelect: (song: Song) => void;
  currentSong: Song;
}

export const MainContent: React.FC<MainContentProps> = ({ onSongSelect, currentSong }) => {
  return (
    <div className="flex-1 h-full overflow-y-auto custom-scrollbar p-8 pb-32">
      {/* Hero Section */}
      <section className="mb-12">
        <h1 className="text-5xl font-bold font-display tracking-tight mb-8">Good evening</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_SONGS.slice(0, 6).map((song) => (
            <motion.div
              key={song.id}
              whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.1)' }}
              onClick={() => onSongSelect(song)}
              className="group flex items-center gap-4 bg-white/5 backdrop-blur-md rounded-xl overflow-hidden cursor-pointer transition-all duration-300 pr-4"
            >
              <img src={song.coverUrl} alt={song.title} className="w-20 h-20 object-cover" />
              <span className="font-bold flex-1 truncate">{song.title}</span>
              <div className="w-10 h-10 rounded-full bg-blue-500 items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex">
                <Play size={20} fill="white" className="ml-1" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Section */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold font-display">Featured for you</h2>
          <button className="text-sm font-bold text-white/40 hover:text-white transition-colors uppercase tracking-widest">Show all</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {MOCK_SONGS.map((song) => (
            <GlassCard 
              key={song.id} 
              className="p-4 flex flex-col gap-4 group cursor-pointer"
              onClick={() => onSongSelect(song)}
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img src={song.coverUrl} alt={song.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center scale-90 group-hover:scale-100 transition-transform duration-300">
                    <Play size={24} fill="black" className="ml-1" />
                  </div>
                </div>
              </div>
              <div className="flex flex-col">
                <h3 className="font-bold truncate group-hover:text-blue-400 transition-colors">{song.title}</h3>
                <p className="text-sm text-white/50 truncate">{song.artist}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Table Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold font-display">Recently Played</h2>
        </div>
        <div className="flex flex-col gap-1">
          <div className="grid grid-cols-[auto_1fr_1fr_auto] gap-4 px-4 py-2 text-xs font-bold text-white/30 uppercase tracking-widest border-b border-white/5">
            <div className="w-8">#</div>
            <div>Title</div>
            <div className="hidden md:block">Album</div>
            <div className="w-12 flex justify-end"><Clock size={14} /></div>
          </div>
          {MOCK_SONGS.map((song, i) => (
            <motion.div
              key={song.id}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
              onClick={() => onSongSelect(song)}
              className={`grid grid-cols-[auto_1fr_1fr_auto] gap-4 px-4 py-3 rounded-xl items-center cursor-pointer transition-colors ${
                currentSong.id === song.id ? 'text-blue-400' : ''
              }`}
            >
              <div className="w-8 text-sm font-mono text-white/30">{i + 1}</div>
              <div className="flex items-center gap-3">
                <img src={song.coverUrl} alt={song.title} className="w-10 h-10 rounded-md object-cover" />
                <div className="flex flex-col min-w-0">
                  <span className="font-bold truncate">{song.title}</span>
                  <span className="text-xs text-white/50 truncate">{song.artist}</span>
                </div>
              </div>
              <div className="hidden md:block text-sm text-white/50 truncate">{song.album}</div>
              <div className="w-12 flex justify-end text-sm font-mono text-white/30">
                {Math.floor(song.duration / 60)}:{(song.duration % 60).toString().padStart(2, '0')}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
