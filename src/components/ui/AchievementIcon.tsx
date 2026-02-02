'use client';

import { motion } from 'framer-motion';
import {
  Footprints,
  BarChart3,
  Swords,
  Crown,
  Wand2,
  Flame,
  CalendarDays,
  Dumbbell,
  Trophy,
  Target,
  Handshake,
  Scissors,
  Scale,
  CircleCheck,
  Coins,
  Star,
  Sparkles,
  PiggyBank,
  Gem,
  Medal,
  Lock,
  type LucideIcon,
} from 'lucide-react';

// Achievement icon configurations with custom gradients
export const achievementIcons: Record<string, {
  icon: LucideIcon;
  gradient: [string, string];
  glow?: string;
}> = {
  // Expense Tracking
  first_expense: {
    icon: Footprints,
    gradient: ['#a855f7', '#6366f1'],
    glow: 'rgba(168, 85, 247, 0.3)',
  },
  expense_10: {
    icon: BarChart3,
    gradient: ['#3b82f6', '#06b6d4'],
    glow: 'rgba(59, 130, 246, 0.3)',
  },
  expense_50: {
    icon: Swords,
    gradient: ['#ef4444', '#f97316'],
    glow: 'rgba(239, 68, 68, 0.3)',
  },
  expense_100: {
    icon: Crown,
    gradient: ['#f59e0b', '#eab308'],
    glow: 'rgba(245, 158, 11, 0.3)',
  },
  expense_500: {
    icon: Wand2,
    gradient: ['#8b5cf6', '#d946ef'],
    glow: 'rgba(139, 92, 246, 0.3)',
  },

  // Streaks
  streak_3: {
    icon: Flame,
    gradient: ['#f97316', '#ef4444'],
    glow: 'rgba(249, 115, 22, 0.3)',
  },
  streak_7: {
    icon: CalendarDays,
    gradient: ['#10b981', '#14b8a6'],
    glow: 'rgba(16, 185, 129, 0.3)',
  },
  streak_14: {
    icon: Dumbbell,
    gradient: ['#6366f1', '#8b5cf6'],
    glow: 'rgba(99, 102, 241, 0.3)',
  },
  streak_30: {
    icon: Trophy,
    gradient: ['#f59e0b', '#fbbf24'],
    glow: 'rgba(245, 158, 11, 0.3)',
  },
  streak_100: {
    icon: Target,
    gradient: ['#ec4899', '#f43f5e'],
    glow: 'rgba(236, 72, 153, 0.3)',
  },

  // Splitting
  first_split: {
    icon: Handshake,
    gradient: ['#14b8a6', '#22d3ee'],
    glow: 'rgba(20, 184, 166, 0.3)',
  },
  split_10: {
    icon: Scissors,
    gradient: ['#f43f5e', '#fb7185'],
    glow: 'rgba(244, 63, 94, 0.3)',
  },
  split_50: {
    icon: Scale,
    gradient: ['#8b5cf6', '#a78bfa'],
    glow: 'rgba(139, 92, 246, 0.3)',
  },

  // Settlements
  first_settlement: {
    icon: CircleCheck,
    gradient: ['#22c55e', '#4ade80'],
    glow: 'rgba(34, 197, 94, 0.3)',
  },
  settlement_10: {
    icon: Coins,
    gradient: ['#eab308', '#facc15'],
    glow: 'rgba(234, 179, 8, 0.3)',
  },

  // Levels
  level_5: {
    icon: Star,
    gradient: ['#06b6d4', '#22d3ee'],
    glow: 'rgba(6, 182, 212, 0.3)',
  },
  level_10: {
    icon: Sparkles,
    gradient: ['#f59e0b', '#fcd34d'],
    glow: 'rgba(245, 158, 11, 0.3)',
  },

  // Savings
  saver_1000: {
    icon: PiggyBank,
    gradient: ['#ec4899', '#f472b6'],
    glow: 'rgba(236, 72, 153, 0.3)',
  },
  saver_5000: {
    icon: Gem,
    gradient: ['#3b82f6', '#60a5fa'],
    glow: 'rgba(59, 130, 246, 0.3)',
  },
  saver_10000: {
    icon: Medal,
    gradient: ['#f59e0b', '#fbbf24'],
    glow: 'rgba(245, 158, 11, 0.3)',
  },
};

interface AchievementIconProps {
  achievementId: string;
  unlocked: boolean;
  size?: 'sm' | 'md' | 'lg';
  showGlow?: boolean;
}

const sizeConfig = {
  sm: { container: 40, icon: 18, borderRadius: 12 },
  md: { container: 48, icon: 22, borderRadius: 14 },
  lg: { container: 64, icon: 28, borderRadius: 16 },
};

export function AchievementIcon({
  achievementId,
  unlocked,
  size = 'md',
  showGlow = true,
}: AchievementIconProps) {
  const config = achievementIcons[achievementId];
  const { container, icon: iconSize, borderRadius } = sizeConfig[size];

  if (!config) {
    return (
      <div
        className="bg-bg-tertiary flex items-center justify-center"
        style={{ width: container, height: container, borderRadius }}
      >
        <Lock size={iconSize * 0.7} className="text-text-quaternary" />
      </div>
    );
  }

  const Icon = config.icon;

  if (!unlocked) {
    return (
      <div
        className="bg-bg-tertiary flex items-center justify-center"
        style={{ width: container, height: container, borderRadius }}
      >
        <Icon size={iconSize} className="text-text-quaternary opacity-40" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', damping: 12, stiffness: 200 }}
      className="relative flex items-center justify-center"
      style={{
        width: container,
        height: container,
        borderRadius,
        background: `linear-gradient(135deg, ${config.gradient[0]} 0%, ${config.gradient[1]} 100%)`,
        boxShadow: showGlow && config.glow
          ? `0 4px 20px ${config.glow}, 0 0 40px ${config.glow}`
          : undefined,
      }}
    >
      {/* Inner shine effect */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          borderRadius,
          background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 50%)',
        }}
      />

      <Icon
        size={iconSize}
        className="text-white relative z-10"
        strokeWidth={2.5}
      />
    </motion.div>
  );
}
