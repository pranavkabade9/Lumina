import { motion, AnimatePresence } from 'motion/react';
import React, { useEffect, useRef } from 'react';
import { Song } from '../types';

interface LyricsPanelProps {
  song: Song;
  currentTime: number;
}

export const LyricsPanel: React.FC<LyricsPanelProps> = ({ song, currentTime }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const activeIndex = song.lyrics.findIndex((line, index) => {
    const nextLine = song.lyrics[index + 1];
    return currentTime >= line.time && (!nextLine || currentTime < nextLine.time);
  });

  useEffect(() => {
    if (scrollRef.current && activeIndex !== -1) {
      const activeElement = scrollRef.current.children[activeIndex] as HTMLElement;
      if (activeElement) {
        scrollRef.current.scrollTo({
          top: activeElement.offsetTop - scrollRef.current.offsetHeight / 2 + activeElement.offsetHeight / 2,
          behavior: 'smooth'
        });
      }
    }
  }, [activeIndex]);

  return (
    <div 
      ref={scrollRef}
      className="h-full overflow-y-auto custom-scrollbar py-20 px-8 mask-fade-edges"
      style={{
        maskImage: 'linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)'
      }}
    >
      <div className="flex flex-col gap-8">
        {song.lyrics.map((line, index) => (
          <motion.p
            key={index}
            initial={{ opacity: 0.2, y: 20 }}
            animate={{ 
              opacity: index === activeIndex ? 1 : 0.2,
              scale: index === activeIndex ? 1.1 : 1,
              y: 0
            }}
            transition={{ duration: 0.5 }}
            className={`text-2xl md:text-4xl font-bold transition-all duration-500 cursor-pointer hover:opacity-100 ${
              index === activeIndex ? 'text-white text-glow' : 'text-white/40'
            }`}
          >
            {line.text}
          </motion.p>
        ))}
      </div>
    </div>
  );
};
