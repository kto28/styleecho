'use client';

import { MOCK_WEATHER } from '@/lib/mock-data';
import { CloudSun } from 'lucide-react';

export default function WeatherWidget() {
  const w = MOCK_WEATHER;

  return (
    <div className="flex items-center gap-3 bg-white rounded-2xl px-4 py-3 shadow-sm border border-[var(--border)]">
      <CloudSun size={28} className="text-[var(--primary)]" />
      <div>
        <p className="text-lg font-semibold leading-tight">{w.temp}°C</p>
        <p className="text-xs text-[var(--muted-foreground)]">{w.condition}</p>
      </div>
    </div>
  );
}
