export type MoodType = 'happy' | 'productive' | 'tired' | 'chill' | 'anxious';

export interface OutfitLog {
  id: string;
  date: string; // YYYY-MM-DD
  photoUrl: string | null;
  mood: MoodType | null;
  moodScore: number; // 1-10
  aiSuggestion: string | null;
  notes: string;
}

export interface WardrobeItem {
  id: string;
  name: string;
  category: 'tops' | 'bottoms' | 'shoes' | 'accessories';
  color: string;
  photoUrl: string;
  tags: string[];
}

export interface WeatherData {
  temp: number;
  condition: string;
  icon: string;
}

export const MOOD_CONFIG: Record<MoodType, { emoji: string; label: string; color: string; suggestion: string }> = {
  happy: {
    emoji: '😊',
    label: 'Happy',
    color: '#F2C94C',
    suggestion: 'Bright colors & playful patterns — show off that energy!',
  },
  productive: {
    emoji: '💪',
    label: 'Productive',
    color: '#6FCF97',
    suggestion: 'Sharp, structured pieces — blazer, clean lines, monochrome palette.',
  },
  tired: {
    emoji: '😴',
    label: 'Tired',
    color: '#BB6BD9',
    suggestion: 'Comfortable & bright colors — soft knits, warm tones to lift your mood.',
  },
  chill: {
    emoji: '😎',
    label: 'Chill',
    color: '#56CCF2',
    suggestion: 'Relaxed, effortless layers — denim, oversized fits, neutral earth tones.',
  },
  anxious: {
    emoji: '😰',
    label: 'Anxious',
    color: '#F2994A',
    suggestion: 'Grounding, calming tones — soft textures, sage green, lavender, breathable fabrics.',
  },
};
