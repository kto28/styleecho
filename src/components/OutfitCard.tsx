'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Plus, ImageIcon } from 'lucide-react';
import { useStyleEcho } from '@/lib/store';

export default function OutfitCard() {
  const logs = useStyleEcho((s) => s.logs);
  const addLog = useStyleEcho((s) => s.addLog);
  const updateLog = useStyleEcho((s) => s.updateLog);
  const fileRef = useRef<HTMLInputElement>(null);

  const today = new Date().toISOString().split('T')[0];
  const todayLog = logs.find((l) => l.date === today);
  const photoUrl = todayLog?.photoUrl;

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      if (todayLog) {
        updateLog(todayLog.id, { photoUrl: dataUrl });
      } else {
        addLog({
          id: `log-${Date.now()}`,
          date: today,
          photoUrl: dataUrl,
          mood: null,
          moodScore: 5,
          aiSuggestion: null,
          notes: '',
        });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-[var(--border)] overflow-hidden">
      <div className="px-4 pt-3 pb-2 flex items-center justify-between">
        <h3 className="font-semibold text-sm">Today&apos;s Outfit</h3>
        <span className="text-[10px] text-[var(--muted-foreground)]">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
        </span>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handlePhoto}
        className="hidden"
      />

      {photoUrl ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative aspect-[3/4] bg-[var(--secondary)] cursor-pointer"
          onClick={() => fileRef.current?.click()}
        >
          <img
            src={photoUrl}
            alt="Today's outfit"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-2 right-2 bg-white/80 backdrop-blur-sm rounded-full p-1.5">
            <ImageIcon size={14} className="text-[var(--muted-foreground)]" />
          </div>
        </motion.div>
      ) : (
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => fileRef.current?.click()}
          className="w-full aspect-[3/4] bg-[var(--secondary)] flex flex-col items-center justify-center gap-3 transition-colors hover:bg-[var(--muted)]"
        >
          <div className="w-14 h-14 rounded-full bg-[var(--primary)]/10 flex items-center justify-center">
            <Plus size={24} className="text-[var(--primary)]" />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-[var(--foreground)]">Add Today&apos;s Look</p>
            <p className="text-[10px] text-[var(--muted-foreground)] mt-0.5">Tap to upload or take a photo</p>
          </div>
        </motion.button>
      )}
    </div>
  );
}
