'use client';

import { useState, useCallback } from 'react';
import { useStore } from '@/store';
import { createClient } from '@/lib/supabase/client';
import { getLevelFromXP, XP_REWARDS } from '@/constants/gamification';

export function useXP() {
  const { gamification, setGamification, user } = useStore();
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [newLevel, setNewLevel] = useState(1);

  const currentXP = gamification?.xp ?? 0;
  const levelInfo = getLevelFromXP(currentXP);

  const addXP = useCallback(async (amount: number): Promise<{ newXP: number; leveledUp: boolean }> => {
    if (!user || !gamification) {
      return { newXP: 0, leveledUp: false };
    }

    const supabase = createClient();
    const newXP = currentXP + amount;
    const oldLevel = getLevelFromXP(currentXP).level;
    const newLevelInfo = getLevelFromXP(newXP);
    const leveledUp = newLevelInfo.level > oldLevel;

    const { data, error } = await supabase
      .from('user_gamification')
      .update({
        xp: newXP,
        level: newLevelInfo.level,
      })
      .eq('user_id', user.id)
      .select()
      .single();

    if (!error && data) {
      setGamification(data);

      if (leveledUp) {
        setNewLevel(newLevelInfo.level);
        setShowLevelUp(true);
      }
    }

    return { newXP, leveledUp };
  }, [user, gamification, currentXP, setGamification]);

  const closeLevelUp = useCallback(() => {
    setShowLevelUp(false);
  }, []);

  return {
    xp: currentXP,
    level: levelInfo.level,
    levelTitle: levelInfo.title,
    progress: levelInfo.progress,
    xpToNextLevel: levelInfo.xpToNext,
    addXP,
    showLevelUp,
    newLevel,
    closeLevelUp,
    XP_REWARDS,
  };
}
