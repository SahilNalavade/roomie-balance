// XP rewards for different actions
export const XP_REWARDS = {
  LOG_EXPENSE: 10,
  LOG_SPLIT_EXPENSE: 15,
  COMPLETE_SETTLEMENT: 25,
  DAILY_STREAK_BONUS: 5,
  FIRST_EXPENSE_OF_DAY: 5,
  UNDER_BUDGET_BONUS: 50,
} as const;

// Level thresholds
interface LevelInfo {
  level: number;
  xp_required: number;
  title: string;
}

export const LEVELS: readonly LevelInfo[] = [
  { level: 1, xp_required: 0, title: 'Rookie' },
  { level: 2, xp_required: 100, title: 'Beginner' },
  { level: 3, xp_required: 300, title: 'Apprentice' },
  { level: 4, xp_required: 600, title: 'Tracker' },
  { level: 5, xp_required: 1000, title: 'Budgeter' },
  { level: 6, xp_required: 1500, title: 'Saver' },
  { level: 7, xp_required: 2200, title: 'Planner' },
  { level: 8, xp_required: 3000, title: 'Expert' },
  { level: 9, xp_required: 4000, title: 'Master' },
  { level: 10, xp_required: 5500, title: 'Legend' },
];

export const getLevelFromXP = (xp: number): { level: number; title: string; progress: number; xpToNext: number } => {
  let currentLevel = LEVELS[0];
  let nextLevel = LEVELS[1];

  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].xp_required) {
      currentLevel = LEVELS[i];
      nextLevel = LEVELS[i + 1] || LEVELS[i];
      break;
    }
  }

  const xpInCurrentLevel = xp - currentLevel.xp_required;
  const xpNeededForNextLevel = nextLevel.xp_required - currentLevel.xp_required;
  const progress = currentLevel.level === 10 ? 100 : (xpInCurrentLevel / xpNeededForNextLevel) * 100;
  const xpToNext = nextLevel.xp_required - xp;

  return {
    level: currentLevel.level,
    title: currentLevel.title,
    progress: Math.min(progress, 100),
    xpToNext: Math.max(xpToNext, 0),
  };
};

// Streak messages
export const STREAK_MESSAGES = {
  0: "Start your streak today! 🌱",
  1: "1 day! Keep it going! 🔥",
  2: "2 days strong! 🔥",
  3: "3-day streak! You're on fire! 🔥🔥",
  7: "Week warrior! 🗓️🔥",
  14: "Two weeks! Unstoppable! 💪🔥",
  30: "Monthly master! You're incredible! 🏆🔥",
  default: (days: number) => `${days} days! Amazing! 🔥✨`,
} as const;

export const getStreakMessage = (days: number): string => {
  if (days in STREAK_MESSAGES) {
    return STREAK_MESSAGES[days as keyof typeof STREAK_MESSAGES] as string;
  }
  return STREAK_MESSAGES.default(days);
};

// Celebration messages
export const CELEBRATION_MESSAGES = {
  expense_added: [
    "Logged! 💰",
    "Got it! ✅",
    "Tracked! 📊",
    "Noted! 📝",
  ],
  streak_continued: [
    "Streak extended! 🔥",
    "Keep it up! 💪",
    "On fire! 🔥",
  ],
  level_up: [
    "LEVEL UP! 🎉",
    "New level unlocked! ⬆️",
    "You've grown stronger! 💪",
  ],
  achievement_unlocked: [
    "Achievement unlocked! 🏆",
    "New badge! 🎖️",
    "You earned it! ⭐",
  ],
  settlement_complete: [
    "All settled! ✅",
    "Debt free! 🎉",
    "Balanced! ⚖️",
  ],
};

export const getRandomMessage = (type: keyof typeof CELEBRATION_MESSAGES): string => {
  const messages = CELEBRATION_MESSAGES[type];
  return messages[Math.floor(Math.random() * messages.length)];
};
