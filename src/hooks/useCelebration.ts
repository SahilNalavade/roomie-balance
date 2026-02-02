'use client';

import { useState, useCallback } from 'react';
import { useConfetti } from '@/components/celebrations';
import { useStore } from '@/store';
import { getRandomMessage } from '@/constants/gamification';

interface CelebrationState {
  showXP: boolean;
  xpAmount: number;
}

export function useCelebration() {
  const { fire, fireFromElement } = useConfetti();
  const { addToast, soundEnabled } = useStore();
  const [celebration, setCelebration] = useState<CelebrationState>({
    showXP: false,
    xpAmount: 0,
  });

  const celebrateExpense = useCallback((xpGained: number) => {
    // Show XP animation
    setCelebration({ showXP: true, xpAmount: xpGained });
    setTimeout(() => setCelebration({ showXP: false, xpAmount: 0 }), 1500);

    // Show toast
    addToast({
      type: 'success',
      message: getRandomMessage('expense_added'),
      description: `+${xpGained} XP`,
    });

    // Play sound if enabled
    if (soundEnabled) {
      // Sound would be played here - we'll use the Howler library or similar
    }
  }, [addToast, soundEnabled]);

  const celebrateStreak = useCallback((days: number) => {
    addToast({
      type: 'success',
      message: `🔥 ${days} day streak!`,
      description: getRandomMessage('streak_continued'),
    });
  }, [addToast]);

  const celebrateLevelUp = useCallback(() => {
    fire();
    addToast({
      type: 'achievement',
      message: getRandomMessage('level_up'),
    });
  }, [fire, addToast]);

  const celebrateAchievement = useCallback((name: string, xpReward: number) => {
    fire({ particleCount: 80, spread: 100 });
    addToast({
      type: 'achievement',
      message: getRandomMessage('achievement_unlocked'),
      description: `${name} - +${xpReward} XP`,
    });
  }, [fire, addToast]);

  const celebrateSettlement = useCallback(() => {
    fire({ particleCount: 100, spread: 70 });
    fire({ particleCount: 100, spread: 70, origin: { y: 0.7 } });
    addToast({
      type: 'success',
      message: getRandomMessage('settlement_complete'),
    });
  }, [fire, addToast]);

  const fireConfettiFrom = useCallback((element: HTMLElement) => {
    fireFromElement(element);
  }, [fireFromElement]);

  return {
    celebration,
    celebrateExpense,
    celebrateStreak,
    celebrateLevelUp,
    celebrateAchievement,
    celebrateSettlement,
    fireConfettiFrom,
  };
}
