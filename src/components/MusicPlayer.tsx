import { 
  Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, 
  Volume2, Maximize2, ChevronDown, ListMusic, Mic2, Share2, MoreHorizontal 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect } from 'react';
import { Song } from '../types';
import { AnimatedButton } from './AnimatedButton';
import { LyricsPanel } from './LyricsPanel';

interface MusicPlayerProps {
  currentSong: Song;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  currentSong,
  isPlaying,
  onTogglePlay,
  onNext,
  onPrev
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [showLyrics, setShowLyrics] = useState(false);

  // Simulate progress
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => (prev + 1) % currentSong.duration);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentSong]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (currentTime / currentSong.duration) * 100;

  return (
    <>
      {/* Mini Player */}
      <motion.div
        layoutId="player-container"
        onClick={() => !isExpanded && setIsExpanded(true)}
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 glass-dark rounded-3xl p-3 flex items-center gap-6 cursor-pointer group transition-all duration-500 hover:scale-[1.02] ${
          isExpanded ? 'opacity-0 pointer-events-none' : 'w-[90%] max-w-4xl'
        }`}
      >
        <div className="flex items-center gap-4 flex-1">
          <motion.img
            layoutId="album-art"
            src={currentSong.coverUrl}
            alt={currentSong.title}
            className="w-14 h-14 rounded-xl object-cover shadow-lg"
          />
          <div className="flex flex-col">
            <motion.h4 layoutId="song-title" className="font-bold text-sm">{currentSong.title}</motion.h4>
            <motion.p layoutId="artist-name" className="text-xs text-white/50">{currentSong.artist}</motion.p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="p-2 text-white/50 hover:text-white transition-colors"
          >
            <SkipBack size={20} fill="currentColor" />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onTogglePlay(); }}
            className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform"
          >
            {isPlaying ? <Pause size={20} fill="black" /> : <Play size={20} fill="black" className="ml-1" />}
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="p-2 text-white/50 hover:text-white transition-colors"
          >
            <SkipForward size={20} fill="currentColor" />
          </button>
        </div>

        <div className="hidden md:flex items-center gap-4 flex-1 justify-end px-4">
          <div className="flex items-center gap-2 w-32">
            <Volume2 size={16} className="text-white/50" />
            <div className="h-1 flex-1 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-white w-2/3" />
            </div>
          </div>
          <button className="p-2 text-white/50 hover:text-white transition-colors">
            <Maximize2 size={18} />
          </button>
        </div>

        {/* Mini Progress Bar */}
        <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-white/40"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: 'linear' }}
          />
        </div>
      </motion.div>

      {/* Expanded Player */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-black overflow-hidden flex flex-col"
          >
            {/* Dynamic Background */}
            <div 
              className="absolute inset-0 opacity-40 blur-[120px] transition-all duration-1000"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${currentSong.color} 0%, transparent 70%)`
              }}
            />

            {/* Header */}
            <div className="relative z-10 p-8 flex items-center justify-between">
              <button 
                onClick={() => setIsExpanded(false)}
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
              >
                <ChevronDown size={24} />
              </button>
              <div className="flex flex-col items-center">
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-bold mb-1">Playing from</span>
                <span className="text-sm font-medium">{currentSong.album}</span>
              </div>
              <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                <MoreHorizontal size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="relative z-10 flex-1 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 px-8 md:px-24 max-w-7xl mx-auto w-full">
              {/* Left: Album Art */}
              <motion.div 
                layoutId="album-art"
                className={`relative group ${showLyrics ? 'hidden md:block md:w-1/3' : 'w-full max-w-md'}`}
              >
                <img 
                  src={currentSong.coverUrl} 
                  alt={currentSong.title}
                  className="w-full aspect-square rounded-3xl object-cover shadow-2xl shadow-black/50"
                />
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>

              {/* Right: Controls or Lyrics */}
              <div className={`flex-1 flex flex-col ${showLyrics ? 'h-[70vh]' : 'items-center md:items-start'}`}>
                {showLyrics ? (
                  <LyricsPanel song={currentSong} currentTime={currentTime} />
                ) : (
                  <div className="w-full flex flex-col items-center md:items-start gap-8">
                    <div className="flex flex-col items-center md:items-start gap-2">
                      <motion.h2 
                        layoutId="song-title"
                        className="text-4xl md:text-6xl font-bold font-display tracking-tight text-center md:text-left"
                      >
                        {currentSong.title}
                      </motion.h2>
                      <motion.p 
                        layoutId="artist-name"
                        className="text-xl md:text-2xl text-white/50 font-medium"
                      >
                        {currentSong.artist}
                      </motion.p>
                    </div>

                    {/* Progress */}
                    <div className="w-full flex flex-col gap-3">
                      <div className="relative h-1.5 w-full bg-white/10 rounded-full cursor-pointer group">
                        <motion.div 
                          className="absolute inset-y-0 left-0 bg-white rounded-full"
                          style={{ width: `${progress}%` }}
                        />
                        <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg scale-0 group-hover:scale-100 transition-transform" style={{ left: `${progress}%` }} />
                      </div>
                      <div className="flex justify-between text-xs font-mono text-white/30 tracking-wider">
                        <span>{formatTime(currentTime)}</span>
                        <span>{formatTime(currentSong.duration)}</span>
                      </div>
                    </div>

                    {/* Playback Controls */}
                    <div className="flex items-center justify-center md:justify-start gap-10">
                      <button className="text-white/30 hover:text-white transition-colors">
                        <Shuffle size={24} />
                      </button>
                      <button onClick={onPrev} className="text-white hover:scale-110 transition-transform">
                        <SkipBack size={40} fill="currentColor" />
                      </button>
                      <button 
                        onClick={onTogglePlay}
                        className="w-20 h-20 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform shadow-xl shadow-white/10"
                      >
                        {isPlaying ? <Pause size={36} fill="black" /> : <Play size={36} fill="black" className="ml-2" />}
                      </button>
                      <button onClick={onNext} className="text-white hover:scale-110 transition-transform">
                        <SkipForward size={40} fill="currentColor" />
                      </button>
                      <button className="text-white/30 hover:text-white transition-colors">
                        <Repeat size={24} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="relative z-10 p-12 flex items-center justify-center gap-8">
              <button 
                onClick={() => setShowLyrics(!showLyrics)}
                className={`p-4 rounded-2xl transition-all duration-300 ${showLyrics ? 'bg-white text-black' : 'bg-white/5 text-white/50 hover:bg-white/10'}`}
              >
                <Mic2 size={24} />
              </button>
              <button className="p-4 rounded-2xl bg-white/5 text-white/50 hover:bg-white/10 transition-all duration-300">
                <ListMusic size={24} />
              </button>
              <button className="p-4 rounded-2xl bg-white/5 text-white/50 hover:bg-white/10 transition-all duration-300">
                <Share2 size={24} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
