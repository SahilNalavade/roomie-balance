'use client';

import { useCallback } from 'react';
import { useStore } from '@/store';
import { createClient } from '@/lib/supabase/client';
import { getTodayDate } from '@/lib/formatters';

export function useStreak() {
  const { gamification, setGamification, user, addToast } = useStore();

  const checkAndUpdateStreak = useCallback(async () => {
    if (!user || !gamification) return;

    const supabase = createClient();
    const today = getTodayDate();
    const lastActivity = gamification.last_activity_date;

    // Already logged today
    if (lastActivity === today) {
      return { updated: false, newStreak: gamification.current_streak };
    }

    let newStreak = 1;
    let longestStreak = gamification.longest_streak;

    if (lastActivity) {
      const lastDate = new Date(lastActivity);
      const todayDate = new Date(today);
      const diffDays = Math.floor(
        (todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24)
      );

      if (diffDays === 1) {
        // Consecutive day - extend streak
        newStreak = gamification.current_streak + 1;
        if (newStreak > longestStreak) {
          longestStreak = newStreak;
        }
      } else if (diffDays > 1) {
        // Streak broken
        if (gamification.streak_freezes > 0 && diffDays === 2) {
          // Use streak freeze
          newStreak = gamification.current_streak;
          const { error } = await supabase
            .from('user_gamification')
            .update({
              streak_freezes: gamification.streak_freezes - 1,
              last_activity_date: today,
            })
            .eq('user_id', user.id);

          if (!error) {
            addToast({
              type: 'info',
              message: 'Streak freeze used!',
              description: `${gamification.streak_freezes - 1} freezes remaining`,
            });
            setGamification({
              ...gamification,
              streak_freezes: gamification.streak_freezes - 1,
              last_activity_date: today,
            });
          }
          return { updated: true, newStreak, usedFreeze: true };
        }
        // Reset streak
        newStreak = 1;
      }
    }

    // Update in database
    const { data, error } = await supabase
      .from('user_gamification')
      .update({
        current_streak: newStreak,
        longest_streak: longestStreak,
        last_activity_date: today,
      })
      .eq('user_id', user.id)
      .select()
      .single();

    if (!error && data) {
      setGamification(data);

      // Show streak notification if extended
      if (newStreak > 1) {
        addToast({
          type: 'success',
          message: `🔥 ${newStreak} day streak!`,
          description: newStreak > gamification.current_streak
            ? 'Keep it up!'
            : 'Streak maintained!',
        });
      }
    }

    return { updated: true, newStreak };
  }, [user, gamification, setGamification, addToast]);

  return {
    currentStreak: gamification?.current_streak ?? 0,
    longestStreak: gamification?.longest_streak ?? 0,
    lastActivityDate: gamification?.last_activity_date,
    streakFreezes: gamification?.streak_freezes ?? 0,
    checkAndUpdateStreak,
  };
}
