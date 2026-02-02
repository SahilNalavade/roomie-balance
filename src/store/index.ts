import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Profile, Household, Expense, SplitExpense, Budget, UserGamification, UserAchievement, Toast } from '@/types';

interface AppState {
  // User
  user: Profile | null;
  setUser: (user: Profile | null) => void;

  // Household
  household: Household | null;
  householdMembers: Profile[];
  setHousehold: (household: Household | null) => void;
  setHouseholdMembers: (members: Profile[]) => void;

  // Expenses
  expenses: Expense[];
  setExpenses: (expenses: Expense[]) => void;
  addExpense: (expense: Expense) => void;
  removeExpense: (id: string) => void;

  // Split Expenses
  splitExpenses: SplitExpense[];
  setSplitExpenses: (expenses: SplitExpense[]) => void;
  addSplitExpense: (expense: SplitExpense) => void;

  // Budgets
  budgets: Budget[];
  setBudgets: (budgets: Budget[]) => void;
  updateBudget: (budget: Budget) => void;

  // Gamification
  gamification: UserGamification | null;
  setGamification: (gamification: UserGamification | null) => void;
  achievements: UserAchievement[];
  setAchievements: (achievements: UserAchievement[]) => void;
  addAchievement: (achievement: UserAchievement) => void;

  // UI State
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;

  // Sound enabled
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;

  // Quick add modal
  isQuickAddOpen: boolean;
  setQuickAddOpen: (open: boolean) => void;

  // Loading states
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;

  // Reset store
  reset: () => void;
}

const initialState = {
  user: null,
  household: null,
  householdMembers: [],
  expenses: [],
  splitExpenses: [],
  budgets: [],
  gamification: null,
  achievements: [],
  toasts: [],
  soundEnabled: true,
  isQuickAddOpen: false,
  isLoading: false,
};

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      ...initialState,

      // User
      setUser: (user) => set({ user }),

      // Household
      setHousehold: (household) => set({ household }),
      setHouseholdMembers: (householdMembers) => set({ householdMembers }),

      // Expenses
      setExpenses: (expenses) => set({ expenses }),
      addExpense: (expense) =>
        set((state) => ({ expenses: [expense, ...state.expenses] })),
      removeExpense: (id) =>
        set((state) => ({
          expenses: state.expenses.filter((e) => e.id !== id),
        })),

      // Split Expenses
      setSplitExpenses: (splitExpenses) => set({ splitExpenses }),
      addSplitExpense: (expense) =>
        set((state) => ({
          splitExpenses: [expense, ...state.splitExpenses],
        })),

      // Budgets
      setBudgets: (budgets) => set({ budgets }),
      updateBudget: (budget) =>
        set((state) => ({
          budgets: state.budgets.map((b) =>
            b.id === budget.id ? budget : b
          ),
        })),

      // Gamification
      setGamification: (gamification) => set({ gamification }),
      setAchievements: (achievements) => set({ achievements }),
      addAchievement: (achievement) =>
        set((state) => ({
          achievements: [...state.achievements, achievement],
        })),

      // UI State
      addToast: (toast) =>
        set((state) => ({
          toasts: [
            ...state.toasts,
            { ...toast, id: Math.random().toString(36).substr(2, 9) },
          ],
        })),
      removeToast: (id) =>
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        })),

      // Sound
      setSoundEnabled: (soundEnabled) => set({ soundEnabled }),

      // Quick add
      setQuickAddOpen: (isQuickAddOpen) => set({ isQuickAddOpen }),

      // Loading
      setIsLoading: (isLoading) => set({ isLoading }),

      // Reset
      reset: () => set(initialState),
    }),
    {
      name: 'roomie-balance-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        soundEnabled: state.soundEnabled,
      }),
    }
  )
);
