'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Shirt, Smile, Calendar } from 'lucide-react';
import { useStyleEcho } from '@/lib/store';
import { MOOD_CONFIG, MoodType } from '@/lib/types';

export default function StatsPage() {
  const logs = useStyleEcho((s) => s.logs);
  const wardrobe = useStyleEcho((s) => s.wardrobe);

  const stats = useMemo(() => {
    const totalLogs = logs.length;
    const withPhotos = logs.filter((l) => l.photoUrl).length;
    const withMoods = logs.filter((l) => l.mood).length;

    // Mood distribution
    const moodCounts: Record<string, number> = {};
    logs.forEach((l) => {
      if (l.mood) {
        moodCounts[l.mood] = (moodCounts[l.mood] || 0) + 1;
      }
    });

    // Current streak
    let streak = 0;
    const today = new Date();
    for (let i = 0; i < 365; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      if (logs.find((l) => l.date === dateStr)) {
        streak++;
      } else {
        break;
      }
    }

    // Top mood
    const topMood = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0];

    return { totalLogs, withPhotos, withMoods, moodCounts, streak, topMood };
  }, [logs]);

  const statCards = [
    { icon: Calendar, label: 'Days Logged', value: stats.totalLogs, color: 'var(--primary)' },
    { icon: Shirt, label: 'Outfits Captured', value: stats.withPhotos, color: 'var(--accent)' },
    { icon: TrendingUp, label: 'Current Streak', value: `${stats.streak}d`, color: 'var(--chart-3)' },
    { icon: Smile, label: 'Wardrobe Items', value: wardrobe.length, color: 'var(--chart-4)' },
  ];

  return (
    <div className="px-4 pt-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-xl font-bold tracking-tight mb-1">Style Stats</h1>
        <p className="text-xs text-[var(--muted-foreground)] mb-5">Your style journey at a glance</p>
      </motion.div>

      {/* Stat cards grid */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl p-4 shadow-sm border border-[var(--border)]"
            >
              <Icon size={20} style={{ color: card.color }} className="mb-2" />
              <p className="text-2xl font-bold">{card.value}</p>
              <p className="text-[10px] text-[var(--muted-foreground)] mt-0.5">{card.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Mood distribution */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="bg-white rounded-2xl p-4 shadow-sm border border-[var(--border)] mb-5"
      >
        <h3 className="font-semibold text-sm mb-3">Mood Distribution</h3>
        {stats.withMoods === 0 ? (
          <p className="text-xs text-[var(--muted-foreground)]">No mood data yet. Start logging to see your patterns!</p>
        ) : (
          <div className="space-y-2.5">
            {(Object.entries(MOOD_CONFIG) as [MoodType, typeof MOOD_CONFIG[MoodType]][]).map(([key, config]) => {
              const count = stats.moodCounts[key] || 0;
              const pct = stats.withMoods > 0 ? (count / stats.withMoods) * 100 : 0;
              return (
                <div key={key} className="flex items-center gap-3">
                  <span className="text-lg w-7 text-center">{config.emoji}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium">{config.label}</span>
                      <span className="text-[10px] text-[var(--muted-foreground)]">{count} days</span>
                    </div>
                    <div className="h-2 bg-[var(--secondary)] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: config.color }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </motion.div>

      {/* Top mood */}
      {stats.topMood && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl p-4 shadow-sm border border-[var(--border)] text-center"
        >
          <p className="text-xs text-[var(--muted-foreground)] mb-1">Your most common mood</p>
          <span className="text-4xl">{MOOD_CONFIG[stats.topMood[0] as MoodType].emoji}</span>
          <p className="text-sm font-semibold mt-1">{MOOD_CONFIG[stats.topMood[0] as MoodType].label}</p>
          <p className="text-[10px] text-[var(--muted-foreground)]">{stats.topMood[1]} times logged</p>
        </motion.div>
      )}

      <div className="h-4" />
    </div>
  );
}
