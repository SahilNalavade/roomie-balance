'use client';

import { motion } from 'framer-motion';
import { AchievementIcon } from '@/components/ui';
import type { Achievement } from '@/types';

interface AchievementBadgeProps {
  achievement: Achievement;
  unlocked: boolean;
  unlockedAt?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: { container: 'p-2', text: 'text-[10px]' },
  md: { container: 'p-3', text: 'text-xs' },
  lg: { container: 'p-4', text: 'text-sm' },
};

export function AchievementBadge({
  achievement,
  unlocked,
  unlockedAt,
  size = 'md',
}: AchievementBadgeProps) {
  const styles = sizeClasses[size];

  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`
        flex flex-col items-center gap-1.5 rounded-xl cursor-pointer transition-all
        ${styles.container}
        ${unlocked ? 'bg-bg-tertiary/50' : 'bg-bg-secondary/50 opacity-50'}
      `}
    >
      <AchievementIcon
        achievementId={achievement.id}
        unlocked={unlocked || !achievement.hidden}
        size={size}
        showGlow={unlocked}
      />

      <div className="text-center">
        <p className={`font-medium leading-tight ${styles.text} ${!unlocked ? 'text-text-tertiary' : ''}`}>
          {unlocked || !achievement.hidden ? achievement.name : '???'}
        </p>
      </div>
    </motion.div>
  );
}
