import { WardrobeItem, WeatherData } from './types';

export const MOCK_WARDROBE: WardrobeItem[] = [
  // Tops
  { id: 't1', name: 'White Linen Shirt', category: 'tops', color: '#F5F5F0', photoUrl: '', tags: ['casual', 'summer', 'neutral'] },
  { id: 't2', name: 'Black Turtleneck', category: 'tops', color: '#1A1A1A', photoUrl: '', tags: ['minimal', 'winter', 'structured'] },
  { id: 't3', name: 'Sage Knit Sweater', category: 'tops', color: '#A3B18A', photoUrl: '', tags: ['cozy', 'autumn', 'relaxed'] },
  { id: 't4', name: 'Navy Blazer', category: 'tops', color: '#1B2A4A', photoUrl: '', tags: ['formal', 'structured', 'sharp'] },
  { id: 't5', name: 'Cream Oversized Tee', category: 'tops', color: '#F0EAD6', photoUrl: '', tags: ['casual', 'relaxed', 'summer'] },
  { id: 't6', name: 'Lavender Blouse', category: 'tops', color: '#C4B5D4', photoUrl: '', tags: ['soft', 'spring', 'playful'] },
  { id: 't7', name: 'Striped Breton Top', category: 'tops', color: '#2C3E50', photoUrl: '', tags: ['classic', 'casual', 'pattern'] },
  { id: 't8', name: 'Rust Silk Cami', category: 'tops', color: '#C45B28', photoUrl: '', tags: ['warm', 'evening', 'bright'] },

  // Bottoms
  { id: 'b1', name: 'High-waist Jeans', category: 'bottoms', color: '#4A6FA5', photoUrl: '', tags: ['casual', 'everyday', 'denim'] },
  { id: 'b2', name: 'Black Tailored Trousers', category: 'bottoms', color: '#1A1A1A', photoUrl: '', tags: ['formal', 'structured', 'sharp'] },
  { id: 'b3', name: 'Beige Wide-leg Pants', category: 'bottoms', color: '#D4C5A9', photoUrl: '', tags: ['relaxed', 'neutral', 'summer'] },
  { id: 'b4', name: 'Olive Cargo Pants', category: 'bottoms', color: '#556B2F', photoUrl: '', tags: ['casual', 'utility', 'autumn'] },
  { id: 'b5', name: 'Pleated Midi Skirt', category: 'bottoms', color: '#C4B5D4', photoUrl: '', tags: ['elegant', 'spring', 'soft'] },
  { id: 'b6', name: 'White Linen Shorts', category: 'bottoms', color: '#F5F5F0', photoUrl: '', tags: ['summer', 'casual', 'light'] },

  // Shoes
  { id: 's1', name: 'White Sneakers', category: 'shoes', color: '#FFFFFF', photoUrl: '', tags: ['casual', 'everyday', 'clean'] },
  { id: 's2', name: 'Black Ankle Boots', category: 'shoes', color: '#1A1A1A', photoUrl: '', tags: ['structured', 'autumn', 'sharp'] },
  { id: 's3', name: 'Tan Loafers', category: 'shoes', color: '#C4956A', photoUrl: '', tags: ['classic', 'smart-casual', 'neutral'] },
  { id: 's4', name: 'Canvas Espadrilles', category: 'shoes', color: '#D4C5A9', photoUrl: '', tags: ['summer', 'relaxed', 'light'] },
  { id: 's5', name: 'Sage Suede Mules', category: 'shoes', color: '#A3B18A', photoUrl: '', tags: ['soft', 'spring', 'elegant'] },

  // Accessories
  { id: 'a1', name: 'Gold Chain Necklace', category: 'accessories', color: '#D4A843', photoUrl: '', tags: ['elegant', 'everyday', 'minimal'] },
  { id: 'a2', name: 'Silk Scarf', category: 'accessories', color: '#C45B28', photoUrl: '', tags: ['classic', 'pattern', 'warm'] },
  { id: 'a3', name: 'Leather Tote Bag', category: 'accessories', color: '#8B6F47', photoUrl: '', tags: ['everyday', 'structured', 'neutral'] },
  { id: 'a4', name: 'Round Sunglasses', category: 'accessories', color: '#1A1A1A', photoUrl: '', tags: ['summer', 'cool', 'retro'] },
  { id: 'a5', name: 'Cashmere Beanie', category: 'accessories', color: '#A3B18A', photoUrl: '', tags: ['winter', 'cozy', 'soft'] },
];

export const MOCK_WEATHER: WeatherData = {
  temp: 22,
  condition: 'Partly Cloudy',
  icon: '⛅',
};

export function generateAIOutfit(mood: string, wardrobe: WardrobeItem[]): WardrobeItem[] {
  const tagMap: Record<string, string[]> = {
    happy: ['playful', 'bright', 'pattern', 'summer', 'warm'],
    productive: ['structured', 'sharp', 'formal', 'classic', 'clean'],
    tired: ['cozy', 'soft', 'relaxed', 'warm', 'bright'],
    chill: ['casual', 'relaxed', 'everyday', 'neutral', 'denim'],
    anxious: ['soft', 'neutral', 'cozy', 'light', 'spring'],
  };

  const preferredTags = tagMap[mood] || tagMap.chill;
  const categories: Array<WardrobeItem['category']> = ['tops', 'bottoms', 'shoes', 'accessories'];

  const outfit: WardrobeItem[] = [];

  for (const cat of categories) {
    const items = wardrobe.filter((w) => w.category === cat);
    const scored = items.map((item) => ({
      item,
      score: item.tags.filter((t) => preferredTags.includes(t)).length + Math.random() * 0.5,
    }));
    scored.sort((a, b) => b.score - a.score);
    if (scored.length > 0) {
      outfit.push(scored[0].item);
    }
  }

  return outfit;
}
