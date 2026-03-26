'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RefreshCw } from 'lucide-react';
import { MoodType, MOOD_CONFIG, WardrobeItem } from '@/lib/types';
import { generateAIOutfit } from '@/lib/mock-data';
import { useStyleEcho } from '@/lib/store';
import { Button } from '@/components/ui/button';

interface AIStylistProps {
  mood: MoodType | null;
}

export default function AIStylist({ mood }: AIStylistProps) {
  const wardrobe = useStyleEcho((s) => s.wardrobe);
  const [outfit, setOutfit] = useState<WardrobeItem[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    if (!mood) return;
    setIsGenerating(true);
    setTimeout(() => {
      const result = generateAIOutfit(mood, wardrobe);
      setOutfit(result);
      setIsGenerating(false);
    }, 800);
  };

  const suggestion = mood ? MOOD_CONFIG[mood].suggestion : null;

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-[var(--border)]">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles size={18} className="text-[var(--accent)]" />
        <h3 className="font-semibold text-sm">AI Stylist Suggestion</h3>
      </div>

      {!mood ? (
        <p className="text-xs text-[var(--muted-foreground)]">Select your mood above to get personalized outfit suggestions.</p>
      ) : (
        <>
          <p className="text-xs text-[var(--muted-foreground)] mb-3">{suggestion}</p>

          <Button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full rounded-xl bg-[var(--primary)] hover:bg-[var(--primary)]/90 text-white font-medium text-sm h-10"
          >
            {isGenerating ? (
              <RefreshCw size={16} className="animate-spin mr-2" />
            ) : (
              <Sparkles size={16} className="mr-2" />
            )}
            {isGenerating ? 'Generating...' : "Generate Today's Look"}
          </Button>

          <AnimatePresence>
            {outfit.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 space-y-2"
              >
                {outfit.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 bg-[var(--secondary)] rounded-xl px-3 py-2.5"
                  >
                    <div
                      className="w-8 h-8 rounded-lg border border-[var(--border)] flex-shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium truncate">{item.name}</p>
                      <p className="text-[10px] text-[var(--muted-foreground)] capitalize">{item.category}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}
