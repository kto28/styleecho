'use client';

import { motion } from 'framer-motion';
import { MoodType, MOOD_CONFIG } from '@/lib/types';

interface MoodSelectorProps {
  selected: MoodType | null;
  onSelect: (mood: MoodType) => void;
}

const moods = Object.entries(MOOD_CONFIG) as [MoodType, typeof MOOD_CONFIG[MoodType]][];

export default function MoodSelector({ selected, onSelect }: MoodSelectorProps) {
  return (
    <div className="flex items-center justify-between gap-2">
      {moods.map(([key, config]) => {
        const isActive = selected === key;
        return (
          <motion.button
            key={key}
            whileTap={{ scale: 0.9 }}
            onClick={() => onSelect(key)}
            className={`flex flex-col items-center gap-1 p-2 rounded-2xl flex-1 transition-all duration-200 border-2 ${
              isActive
                ? 'bg-white shadow-md'
                : 'bg-transparent border-transparent'
            }`}
            style={isActive ? { borderColor: config.color } : undefined}
          >
            <span className="text-2xl">{config.emoji}</span>
            <span className={`text-[10px] font-medium ${isActive ? 'text-[var(--foreground)]' : 'text-[var(--muted-foreground)]'}`}>
              {config.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
