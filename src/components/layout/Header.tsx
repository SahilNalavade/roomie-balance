'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useStore } from '@/store';
import { useXP } from '@/hooks';
import { ProgressBar, Zap, Bell, Avatar } from '@/components/ui';

export function Header() {
  const { user } = useStore();
  const { level, levelTitle, progress, xpToNextLevel, xp } = useXP();

  return (
    <header className="sticky top-0 z-40 bg-bg-primary/80 backdrop-blur-xl border-b border-[var(--glass-border)] safe-top">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <motion.div
            whileHover={{ scale: 1.05, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent-muted flex items-center justify-center"
          >
            <span className="text-bg-primary font-bold text-lg">R</span>
          </motion.div>
          <span className="font-semibold text-lg tracking-tight hidden sm:block">
            RoomieBalance
          </span>
        </Link>

        {/* XP Progress - Desktop */}
        {user && (
          <div className="flex-1 max-w-[240px] mx-6 hidden md:block">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5">
                <Zap size={14} className="text-accent" />
                <span className="text-xs font-medium text-accent">
                  Level {level}
                </span>
                <span className="text-xs text-text-tertiary">
                  {levelTitle}
                </span>
              </div>
              <span className="text-xs text-text-tertiary text-mono">
                {xpToNextLevel} XP
              </span>
            </div>
            <ProgressBar progress={progress} height={4} animate={false} />
          </div>
        )}

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2.5 rounded-xl bg-bg-tertiary/50 text-text-secondary hover:text-text-primary transition-colors"
          >
            <Bell size={18} />
          </motion.button>

          {/* User Avatar */}
          {user && (
            <Link href="/profile">
              <Avatar name={user.name} size="sm" />
            </Link>
          )}
        </div>
      </div>

      {/* XP Progress - Mobile */}
      {user && (
        <div className="px-4 pb-3 md:hidden">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              <Zap size={14} className="text-accent" />
              <span className="text-xs font-medium text-accent">Lv.{level}</span>
              <span className="text-xs text-text-tertiary">{levelTitle}</span>
            </div>
            <span className="text-xs text-text-tertiary text-mono">{xpToNextLevel} XP to next</span>
          </div>
          <ProgressBar progress={progress} height={4} animate={false} />
        </div>
      )}
    </header>
  );
}
