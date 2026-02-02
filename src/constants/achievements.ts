import { Achievement } from '@/types';

export const ACHIEVEMENTS: Achievement[] = [
  // Expense Tracking
  {
    id: 'first_expense',
    name: 'First Step',
    description: 'Log your first expense',
    xp_reward: 50,
    requirement: { type: 'expense_count', value: 1 },
  },
  {
    id: 'expense_10',
    name: 'Getting Started',
    description: 'Log 10 expenses',
    xp_reward: 100,
    requirement: { type: 'expense_count', value: 10 },
  },
  {
    id: 'expense_50',
    name: 'Budget Warrior',
    description: 'Log 50 expenses',
    xp_reward: 250,
    requirement: { type: 'expense_count', value: 50 },
  },
  {
    id: 'expense_100',
    name: 'Expense Master',
    description: 'Log 100 expenses',
    xp_reward: 500,
    requirement: { type: 'expense_count', value: 100 },
  },
  {
    id: 'expense_500',
    name: 'Financial Guru',
    description: 'Log 500 expenses',
    xp_reward: 1000,
    requirement: { type: 'expense_count', value: 500 },
    hidden: true,
  },

  // Streaks
  {
    id: 'streak_3',
    name: 'Three-peat',
    description: 'Maintain a 3-day streak',
    xp_reward: 75,
    requirement: { type: 'streak_days', value: 3 },
  },
  {
    id: 'streak_7',
    name: 'Week Warrior',
    description: 'Maintain a 7-day streak',
    xp_reward: 150,
    requirement: { type: 'streak_days', value: 7 },
  },
  {
    id: 'streak_14',
    name: 'Fortnight Fighter',
    description: 'Maintain a 14-day streak',
    xp_reward: 300,
    requirement: { type: 'streak_days', value: 14 },
  },
  {
    id: 'streak_30',
    name: 'Monthly Master',
    description: 'Maintain a 30-day streak',
    xp_reward: 500,
    requirement: { type: 'streak_days', value: 30 },
  },
  {
    id: 'streak_100',
    name: 'Century Streak',
    description: 'Maintain a 100-day streak',
    xp_reward: 2000,
    requirement: { type: 'streak_days', value: 100 },
    hidden: true,
  },

  // Splitting
  {
    id: 'first_split',
    name: 'Sharing is Caring',
    description: 'Create your first split expense',
    xp_reward: 50,
    requirement: { type: 'split_count', value: 1 },
  },
  {
    id: 'split_10',
    name: 'Split Master',
    description: 'Create 10 split expenses',
    xp_reward: 200,
    requirement: { type: 'split_count', value: 10 },
  },
  {
    id: 'split_50',
    name: 'Fair & Square',
    description: 'Create 50 split expenses',
    xp_reward: 500,
    requirement: { type: 'split_count', value: 50 },
  },

  // Settlements
  {
    id: 'first_settlement',
    name: 'Debt Free',
    description: 'Complete your first settlement',
    xp_reward: 75,
    requirement: { type: 'settlement', value: 1 },
  },
  {
    id: 'settlement_10',
    name: 'Settlement Pro',
    description: 'Complete 10 settlements',
    xp_reward: 300,
    requirement: { type: 'settlement', value: 10 },
  },

  // Levels
  {
    id: 'level_5',
    name: 'Rising Star',
    description: 'Reach level 5',
    xp_reward: 100,
    requirement: { type: 'level', value: 5 },
  },
  {
    id: 'level_10',
    name: 'Budget Legend',
    description: 'Reach level 10',
    xp_reward: 250,
    requirement: { type: 'level', value: 10 },
  },

  // Savings (under budget)
  {
    id: 'saver_1000',
    name: 'Saver',
    description: 'Stay ₹1,000 under budget in a month',
    xp_reward: 150,
    requirement: { type: 'savings', value: 1000 },
  },
  {
    id: 'saver_5000',
    name: 'Super Saver',
    description: 'Stay ₹5,000 under budget in a month',
    xp_reward: 400,
    requirement: { type: 'savings', value: 5000 },
  },
  {
    id: 'saver_10000',
    name: 'Savings Champion',
    description: 'Stay ₹10,000 under budget in a month',
    xp_reward: 750,
    requirement: { type: 'savings', value: 10000 },
    hidden: true,
  },
];

export const getAchievementById = (id: string): Achievement | undefined => {
  return ACHIEVEMENTS.find((a) => a.id === id);
};

export const getVisibleAchievements = (): Achievement[] => {
  return ACHIEVEMENTS.filter((a) => !a.hidden);
};
