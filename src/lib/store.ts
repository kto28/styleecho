'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { OutfitLog, WardrobeItem, MoodType } from './types';
import { MOCK_WARDROBE } from './mock-data';

interface StyleEchoState {
  // Outfit logs
  logs: OutfitLog[];
  addLog: (log: OutfitLog) => void;
  updateLog: (id: string, updates: Partial<OutfitLog>) => void;
  getLogByDate: (date: string) => OutfitLog | undefined;
  getTodayLog: () => OutfitLog | undefined;

  // Wardrobe
  wardrobe: WardrobeItem[];
  addWardrobeItem: (item: WardrobeItem) => void;
  removeWardrobeItem: (id: string) => void;

  // Current state
  currentMood: MoodType | null;
  setCurrentMood: (mood: MoodType | null) => void;
}

function getTodayStr(): string {
  return new Date().toISOString().split('T')[0];
}

export const useStyleEcho = create<StyleEchoState>()(
  persist(
    (set, get) => ({
      logs: [],
      wardrobe: MOCK_WARDROBE,
      currentMood: null,

      addLog: (log) =>
        set((state) => ({ logs: [...state.logs, log] })),

      updateLog: (id, updates) =>
        set((state) => ({
          logs: state.logs.map((l) => (l.id === id ? { ...l, ...updates } : l)),
        })),

      getLogByDate: (date) => get().logs.find((l) => l.date === date),

      getTodayLog: () => get().logs.find((l) => l.date === getTodayStr()),

      addWardrobeItem: (item) =>
        set((state) => ({ wardrobe: [...state.wardrobe, item] })),

      removeWardrobeItem: (id) =>
        set((state) => ({ wardrobe: state.wardrobe.filter((w) => w.id !== id) })),

      setCurrentMood: (mood) => set({ currentMood: mood }),
    }),
    {
      name: 'styleecho-storage',
    }
  )
);
