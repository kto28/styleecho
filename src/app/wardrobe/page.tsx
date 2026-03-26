'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Shirt } from 'lucide-react';
import { useStyleEcho } from '@/lib/store';
import { WardrobeItem } from '@/lib/types';

const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'tops', label: 'Tops' },
  { key: 'bottoms', label: 'Bottoms' },
  { key: 'shoes', label: 'Shoes' },
  { key: 'accessories', label: 'Accessories' },
] as const;

type CategoryFilter = 'all' | WardrobeItem['category'];

export default function WardrobePage() {
  const wardrobe = useStyleEcho((s) => s.wardrobe);
  const removeWardrobeItem = useStyleEcho((s) => s.removeWardrobeItem);
  const addWardrobeItem = useStyleEcho((s) => s.addWardrobeItem);
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [showAdd, setShowAdd] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', category: 'tops' as WardrobeItem['category'], color: '#A3B18A' });

  const filtered = useMemo(() => {
    if (filter === 'all') return wardrobe;
    return wardrobe.filter((w) => w.category === filter);
  }, [wardrobe, filter]);

  const handleAdd = () => {
    if (!newItem.name.trim()) return;
    addWardrobeItem({
      id: `w-${Date.now()}`,
      name: newItem.name.trim(),
      category: newItem.category,
      color: newItem.color,
      photoUrl: '',
      tags: [],
    });
    setNewItem({ name: '', category: 'tops', color: '#A3B18A' });
    setShowAdd(false);
  };

  return (
    <div className="px-4 pt-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-1">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Wardrobe</h1>
          <p className="text-xs text-[var(--muted-foreground)]">{wardrobe.length} items</p>
        </div>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowAdd(!showAdd)}
          className="w-9 h-9 rounded-full bg-[var(--primary)] flex items-center justify-center shadow-sm"
        >
          {showAdd ? <X size={16} className="text-white" /> : <Plus size={16} className="text-white" />}
        </motion.button>
      </motion.div>

      {/* Add form */}
      <AnimatePresence>
        {showAdd && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-[var(--border)] mt-3 mb-2 space-y-3">
              <input
                value={newItem.name}
                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                placeholder="Item name..."
                className="w-full bg-[var(--secondary)] rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 ring-[var(--primary)]/30"
              />
              <div className="flex gap-2">
                <select
                  value={newItem.category}
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value as WardrobeItem['category'] })}
                  className="flex-1 bg-[var(--secondary)] rounded-xl px-3 py-2.5 text-sm outline-none"
                >
                  <option value="tops">Tops</option>
                  <option value="bottoms">Bottoms</option>
                  <option value="shoes">Shoes</option>
                  <option value="accessories">Accessories</option>
                </select>
                <input
                  type="color"
                  value={newItem.color}
                  onChange={(e) => setNewItem({ ...newItem, color: e.target.value })}
                  className="w-11 h-11 rounded-xl border-0 cursor-pointer"
                />
              </div>
              <button
                onClick={handleAdd}
                className="w-full bg-[var(--primary)] text-white rounded-xl py-2.5 text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Add Item
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Category filter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex gap-2 mt-4 mb-4 overflow-x-auto no-scrollbar"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setFilter(cat.key)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              filter === cat.key
                ? 'bg-[var(--foreground)] text-white'
                : 'bg-white text-[var(--muted-foreground)] border border-[var(--border)]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </motion.div>

      {/* Items grid */}
      <div className="grid grid-cols-3 gap-2.5">
        <AnimatePresence>
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: i * 0.03 }}
              className="relative group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[var(--border)]">
                <div
                  className="aspect-square flex items-center justify-center"
                  style={{ backgroundColor: item.color + '20' }}
                >
                  {item.photoUrl ? (
                    <img src={item.photoUrl} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-10 h-10 rounded-xl" style={{ backgroundColor: item.color }} />
                  )}
                </div>
                <div className="p-2">
                  <p className="text-[10px] font-medium truncate">{item.name}</p>
                  <p className="text-[9px] text-[var(--muted-foreground)] capitalize">{item.category}</p>
                </div>
              </div>
              <button
                onClick={() => removeWardrobeItem(item.id)}
                className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[var(--destructive)] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={10} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <Shirt size={32} className="mx-auto mb-2 text-[var(--muted-foreground)]" />
          <p className="text-sm text-[var(--muted-foreground)]">No items in this category</p>
        </div>
      )}

      <div className="h-4" />
    </div>
  );
}
