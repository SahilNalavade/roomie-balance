// Database Types
export interface Profile {
  id: string;
  name: string;
  email: string;
  avatar_emoji: string;
  color_theme: string;
  created_at: string;
}

export interface Household {
  id: string;
  name: string;
  invite_code: string;
  created_at: string;
}

export interface HouseholdMember {
  household_id: string;
  user_id: string;
  joined_at: string;
  profile?: Profile;
}

export interface Expense {
  id: string;
  user_id: string;
  household_id: string | null;
  amount: number;
  category: string;
  description: string;
  date: string;
  is_shared: boolean;
  split_id: string | null;
  created_at: string;
}

export interface SplitExpense {
  id: string;
  household_id: string;
  paid_by_user_id: string;
  total_amount: number;
  description: string;
  category: string;
  date: string;
  settled: boolean;
  created_at: string;
  split_details?: SplitDetail[];
  paid_by?: Profile;
}

export interface SplitDetail {
  id: string;
  split_expense_id: string;
  user_id: string;
  amount: number;
  percentage: number;
}

export interface Settlement {
  id: string;
  household_id: string;
  from_user_id: string;
  to_user_id: string;
  amount: number;
  date: string;
  note: string | null;
  created_at: string;
}

export interface Budget {
  id: string;
  user_id: string;
  category: string;
  monthly_limit: number;
  month: string;
  alert_threshold: number;
}

export interface UserGamification {
  id: string;
  user_id: string;
  xp: number;
  level: number;
  current_streak: number;
  longest_streak: number;
  last_activity_date: string | null;
  streak_freezes: number;
}

export interface UserAchievement {
  id: string;
  user_id: string;
  achievement_id: string;
  unlocked_at: string;
}

// Category Types
export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

// Achievement Types
export interface Achievement {
  id: string;
  name: string;
  description: string;
  xp_reward: number;
  requirement: {
    type: 'expense_count' | 'streak_days' | 'level' | 'savings' | 'split_count' | 'settlement';
    value: number;
  };
  hidden?: boolean;
}

// Balance Types
export interface BalanceInfo {
  userId: string;
  userName: string;
  userEmoji: string;
  owes: number;
  isOwed: number;
  netBalance: number;
}

// UI Types
export type ToastType = 'success' | 'error' | 'info' | 'achievement';

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  description?: string;
}

// Form Types
export interface ExpenseFormData {
  amount: string;
  category: string;
  description: string;
  date: string;
  is_shared: boolean;
  split_type: 'equal' | 'custom';
  split_percentages?: Record<string, number>;
}

export interface BudgetFormData {
  category: string;
  monthly_limit: string;
  alert_threshold: string;
}
