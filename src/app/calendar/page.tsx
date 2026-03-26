'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useStyleEcho } from '@/lib/store';
import { MOOD_CONFIG, MoodType } from '@/lib/types';

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default function CalendarPage() {
  const logs = useStyleEcho((s) => s.logs);
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const todayStr = new Date().toISOString().split('T')[0];

  const logMap = useMemo(() => {
    const map: Record<string, { photoUrl: string | null; mood: MoodType | null }> = {};
    logs.forEach((l) => {
      map[l.date] = { photoUrl: l.photoUrl, mood: l.mood };
    });
    return map;
  }, [logs]);

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={`empty-${i}`} />);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const log = logMap[dateStr];
    const isToday = dateStr === todayStr;

    days.push(
      <motion.div
        key={dateStr}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: d * 0.01 }}
        className={`aspect-square rounded-xl flex flex-col items-center justify-center relative text-xs transition-all ${
          isToday ? 'ring-2 ring-[var(--primary)] bg-white shadow-sm' : 'bg-white/50'
        }`}
      >
        {log?.photoUrl ? (
          <div className="absolute inset-1 rounded-lg overflow-hidden">
            <img src={log.photoUrl} alt="" className="w-full h-full object-cover opacity-60" />
          </div>
        ) : null}
        <span className={`relative z-10 font-medium ${isToday ? 'text-[var(--primary)]' : 'text-[var(--foreground)]'}`}>
          {d}
        </span>
        {log?.mood && (
          <div
            className="w-1.5 h-1.5 rounded-full mt-0.5 relative z-10"
            style={{ backgroundColor: MOOD_CONFIG[log.mood].color }}
          />
        )}
      </motion.div>
    );
  }

  return (
    <div className="px-4 pt-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-xl font-bold tracking-tight mb-1">Style Calendar</h1>
        <p className="text-xs text-[var(--muted-foreground)] mb-5">Your outfit & mood history</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl p-4 shadow-sm border border-[var(--border)]"
      >
        {/* Month navigation */}
        <div className="flex items-center justify-between mb-4">
          <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-[var(--secondary)] transition-colors">
            <ChevronLeft size={18} />
          </button>
          <h2 className="text-sm font-semibold">{MONTHS[month]} {year}</h2>
          <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-[var(--secondary)] transition-colors">
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Weekday headers */}
        <div className="grid grid-cols-7 gap-1 mb-1">
          {WEEKDAYS.map((wd) => (
            <div key={wd} className="text-center text-[10px] font-medium text-[var(--muted-foreground)] py-1">
              {wd}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-1">
          {days}
        </div>
      </motion.div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="flex items-center justify-center gap-4 mt-4 flex-wrap"
      >
        {Object.entries(MOOD_CONFIG).map(([key, config]) => (
          <div key={key} className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: config.color }} />
            <span className="text-[10px] text-[var(--muted-foreground)]">{config.label}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
