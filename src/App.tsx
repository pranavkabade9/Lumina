import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { MainContent } from './components/MainContent';
import { MusicPlayer } from './components/MusicPlayer';
import { MOCK_SONGS } from './constants';
import { Song } from './types';

export default function App() {
  const [currentSong, setCurrentSong] = useState<Song>(MOCK_SONGS[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSongSelect = (song: Song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };

  const handleNext = () => {
    const currentIndex = MOCK_SONGS.findIndex(s => s.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % MOCK_SONGS.length;
    setCurrentSong(MOCK_SONGS[nextIndex]);
  };

  const handlePrev = () => {
    const currentIndex = MOCK_SONGS.findIndex(s => s.id === currentSong.id);
    const prevIndex = (currentIndex - 1 + MOCK_SONGS.length) % MOCK_SONGS.length;
    setCurrentSong(MOCK_SONGS[prevIndex]);
  };

  return (
    <div className="flex h-screen w-screen bg-black text-white overflow-hidden relative">
      {/* Dynamic Background Glow */}
      <div 
        className="absolute inset-0 opacity-20 blur-[100px] pointer-events-none transition-all duration-1000"
        style={{
          background: `radial-gradient(circle at 80% 20%, ${currentSong.color} 0%, transparent 50%),
                       radial-gradient(circle at 20% 80%, ${currentSong.color} 0%, transparent 50%)`
        }}
      />

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <MainContent 
        onSongSelect={handleSongSelect} 
        currentSong={currentSong}
      />

      {/* Music Player */}
      <MusicPlayer 
        currentSong={currentSong}
        isPlaying={isPlaying}
        onTogglePlay={() => setIsPlaying(!isPlaying)}
        onNext={handleNext}
        onPrev={handlePrev}
      />

      {/* Custom Scrollbar Styles */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
}
