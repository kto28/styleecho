'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Home, CalendarDays, Camera, BarChart3, Shirt } from 'lucide-react';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/calendar', icon: CalendarDays, label: 'Calendar' },
  { href: '/camera', icon: Camera, label: 'Camera' },
  { href: '/stats', icon: BarChart3, label: 'Stats' },
  { href: '/wardrobe', icon: Shirt, label: 'Wardrobe' },
];

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-t border-[var(--border)]">
      <div className="flex items-center justify-around h-16 max-w-md mx-auto px-2">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <button
              key={item.href}
              onClick={() => router.push(item.href)}
              className="relative flex flex-col items-center justify-center w-14 h-14 rounded-2xl transition-colors"
            >
              {isActive && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-1 rounded-2xl bg-[var(--primary)]/10"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Icon
                size={22}
                className={isActive ? 'text-[var(--primary)]' : 'text-[var(--muted-foreground)]'}
                strokeWidth={isActive ? 2.2 : 1.8}
              />
              <span
                className={`text-[10px] mt-0.5 font-medium ${
                  isActive ? 'text-[var(--primary)]' : 'text-[var(--muted-foreground)]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
      {/* Safe area padding for iOS */}
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}
