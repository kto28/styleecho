'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import OutfitCard from '@/components/OutfitCard';
import MoodSelector from '@/components/MoodSelector';
import WeatherWidget from '@/components/WeatherWidget';
import AIStylist from '@/components/AIStylist';
import { useStyleEcho } from '@/lib/store';
import { MoodType } from '@/lib/types';

export default function HomePage() {
  const currentMood = useStyleEcho((s) => s.currentMood);
  const setCurrentMood = useStyleEcho((s) => s.setCurrentMood);
  const logs = useStyleEcho((s) => s.logs);
  const addLog = useStyleEcho((s) => s.addLog);
  const updateLog = useStyleEcho((s) => s.updateLog);

  const today = new Date().toISOString().split('T')[0];
  const todayLog = logs.find((l) => l.date === today);

  const handleMoodSelect = (mood: MoodType) => {
    setCurrentMood(mood);
    if (todayLog) {
      updateLog(todayLog.id, { mood });
    } else {
      addLog({
        id: `log-${Date.now()}`,
        date: today,
        photoUrl: null,
        mood,
        moodScore: 5,
        aiSuggestion: null,
        notes: '',
      });
    }
  };

  useEffect(() => {
    if (todayLog?.mood) {
      setCurrentMood(todayLog.mood);
    }
  }, [todayLog?.mood, setCurrentMood]);

  return (
    <div className="px-4 pt-6 space-y-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-xl font-bold tracking-tight">StyleEcho</h1>
          <p className="text-xs text-[var(--muted-foreground)]">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <WeatherWidget />
      </motion.div>

      {/* Outfit Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <OutfitCard />
      </motion.div>

      {/* Mood Selector */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl p-4 shadow-sm border border-[var(--border)]"
      >
        <h3 className="font-semibold text-sm mb-3">How are you feeling?</h3>
        <MoodSelector selected={currentMood} onSelect={handleMoodSelect} />
      </motion.div>

      {/* AI Stylist */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <AIStylist mood={currentMood} />
      </motion.div>

      {/* Bottom spacing */}
      <div className="h-4" />
    </div>
  );
}
