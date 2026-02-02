'use client';

import { motion } from 'framer-motion';
import { GlassCard, Flame, Snowflake, Trophy } from '@/components/ui';
import { useStreak } from '@/hooks';
import { getStreakMessage } from '@/constants/gamification';

export function StreakDisplay() {
  const { currentStreak, longestStreak, streakFreezes } = useStreak();

  return (
    <GlassCard variant="accent" padding="lg">
      <div className="flex items-center justify-between">
        {/* Streak info */}
        <div className="flex items-center gap-4">
          {/* Animated flame */}
          <motion.div
            animate={currentStreak > 0 ? {
              scale: [1, 1.1, 1],
            } : {}}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`
              icon-container icon-container-xl rounded-2xl
              ${currentStreak > 0 ? 'bg-warning/15' : 'bg-bg-tertiary'}
            `}
          >
            <Flame
              size={28}
              className={currentStreak > 0 ? 'text-warning' : 'text-text-tertiary'}
              fill={currentStreak > 0 ? 'currentColor' : 'none'}
            />
          </motion.div>

          <div>
            <div className="flex items-baseline gap-2">
              <motion.span
                key={currentStreak}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-3xl font-bold text-mono"
              >
                {currentStreak}
              </motion.span>
              <span className="text-text-secondary text-sm">day streak</span>
            </div>
            <p className="text-sm text-text-tertiary mt-0.5">
              {getStreakMessage(currentStreak)}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="text-right space-y-1">
          <div className="flex items-center gap-1.5 justify-end">
            <Trophy size={14} className="text-text-tertiary" />
            <span className="text-sm text-text-secondary">Best: </span>
            <span className="text-sm font-semibold text-mono">{longestStreak}</span>
          </div>
          {streakFreezes > 0 && (
            <div className="flex items-center gap-1.5 justify-end">
              <Snowflake size={14} className="text-info" />
              <span className="text-sm text-info">{streakFreezes} freeze{streakFreezes > 1 ? 's' : ''}</span>
            </div>
          )}
        </div>
      </div>

      {/* Week progress */}
      <div className="mt-5 flex gap-1.5">
        {[...Array(7)].map((_, i) => {
          const dayLabels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
          const isActive = i < Math.min(currentStreak, 7);
          return (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.05, type: 'spring', stiffness: 400 }}
              className="flex-1 flex flex-col items-center gap-1.5"
            >
              <div
                className={`
                  w-full aspect-square rounded-lg flex items-center justify-center text-xs font-medium
                  transition-all duration-300
                  ${isActive
                    ? 'bg-accent/20 text-accent border border-accent/30'
                    : 'bg-bg-tertiary text-text-quaternary border border-transparent'
                  }
                `}
              >
                {isActive ? '✓' : dayLabels[i]}
              </div>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}
