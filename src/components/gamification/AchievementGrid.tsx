'use client';

import { motion } from 'framer-motion';
import { GlassCard, ProgressBar, Trophy } from '@/components/ui';
import { AchievementBadge } from './AchievementBadge';
import { useStore } from '@/store';
import { ACHIEVEMENTS, getVisibleAchievements } from '@/constants/achievements';

export function AchievementGrid() {
  const { achievements: userAchievements } = useStore();

  const unlockedIds = new Set(userAchievements.map((a) => a.achievement_id));
  const unlockedCount = userAchievements.length;
  const totalCount = ACHIEVEMENTS.length;
  const visibleAchievements = getVisibleAchievements();

  const hiddenUnlocked = ACHIEVEMENTS.filter(
    (a) => a.hidden && unlockedIds.has(a.id)
  );

  const displayedAchievements = [...visibleAchievements, ...hiddenUnlocked];

  return (
    <div className="space-y-4">
      {/* Progress header */}
      <GlassCard variant="default" padding="md">
        <div className="flex items-center gap-3 mb-3">
          <div className="icon-container icon-container-md bg-warning/15 rounded-xl">
            <Trophy size={18} className="text-warning" />
          </div>
          <div className="flex-1">
            <h3 className="font-medium text-sm">Achievements</h3>
            <p className="text-xs text-text-tertiary">
              {unlockedCount} of {totalCount} unlocked
            </p>
          </div>
          <span className="text-xl font-bold text-mono text-warning">
            {Math.round((unlockedCount / totalCount) * 100)}%
          </span>
        </div>

        <ProgressBar
          progress={(unlockedCount / totalCount) * 100}
          height={6}
          status="warning"
        />
      </GlassCard>

      {/* Achievement grid */}
      <div className="grid grid-cols-4 gap-2">
        {displayedAchievements.map((achievement) => {
          const userAchievement = userAchievements.find(
            (a) => a.achievement_id === achievement.id
          );

          return (
            <AchievementBadge
              key={achievement.id}
              achievement={achievement}
              unlocked={!!userAchievement}
              unlockedAt={userAchievement?.unlocked_at}
              size="sm"
            />
          );
        })}
      </div>

      {/* Hidden achievements hint */}
      {ACHIEVEMENTS.some((a) => a.hidden && !unlockedIds.has(a.id)) && (
        <p className="text-center text-xs text-text-tertiary">
          Hidden achievements await discovery
        </p>
      )}
    </div>
  );
}
