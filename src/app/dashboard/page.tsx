'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { AppShell } from '@/components/layout';
import { QuickStats, BalanceCard, StreakDisplay, RecentExpenses } from '@/components/dashboard';
import { QuickAddBar } from '@/components/expenses';
import { XPGain, LevelUpModal } from '@/components/celebrations';
import { useStore } from '@/store';
import { useXP } from '@/hooks';
import { createClient } from '@/lib/supabase/client';

export default function DashboardPage() {
  const {
    setUser,
    setHousehold,
    setHouseholdMembers,
    setExpenses,
    setSplitExpenses,
    setBudgets,
    setGamification,
    setAchievements,
  } = useStore();

  const { showLevelUp, newLevel, closeLevelUp } = useXP();

  // Fetch user data on mount
  useEffect(() => {
    const fetchData = async () => {
      const supabase = createClient();

      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Fetch profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (profile) {
        setUser(profile);
      }

      // Fetch gamification
      const { data: gamification } = await supabase
        .from('user_gamification')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (gamification) {
        setGamification(gamification);
      }

      // Fetch achievements
      const { data: achievements } = await supabase
        .from('user_achievements')
        .select('*')
        .eq('user_id', user.id);

      if (achievements) {
        setAchievements(achievements);
      }

      // Fetch household membership
      const { data: membership } = await supabase
        .from('household_members')
        .select('household_id')
        .eq('user_id', user.id)
        .maybeSingle();

      if (membership) {
        // Fetch household
        const { data: household } = await supabase
          .from('households')
          .select('*')
          .eq('id', membership.household_id)
          .single();

        if (household) {
          setHousehold(household);

          // Fetch all household members
          const { data: members } = await supabase
            .from('household_members')
            .select('user_id, profiles(*)')
            .eq('household_id', household.id);

          if (members) {
            const profiles = members
              .map((m) => m.profiles)
              .filter(Boolean) as any[];
            setHouseholdMembers(profiles);
          }

          // Fetch split expenses
          const { data: splitExpenses } = await supabase
            .from('split_expenses')
            .select('*, split_details(*), paid_by:profiles!paid_by_user_id(*)')
            .eq('household_id', household.id)
            .order('created_at', { ascending: false });

          if (splitExpenses) {
            setSplitExpenses(splitExpenses);
          }
        }
      }

      // Fetch user's expenses
      const { data: expenses } = await supabase
        .from('expenses')
        .select('*')
        .eq('user_id', user.id)
        .order('date', { ascending: false })
        .order('created_at', { ascending: false });

      if (expenses) {
        setExpenses(expenses);
      }

      // Fetch budgets
      const { data: budgets } = await supabase
        .from('budgets')
        .select('*')
        .eq('user_id', user.id);

      if (budgets) {
        setBudgets(budgets);
      }
    };

    fetchData();
  }, [
    setUser,
    setHousehold,
    setHouseholdMembers,
    setExpenses,
    setSplitExpenses,
    setBudgets,
    setGamification,
    setAchievements,
  ]);

  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-6 pb-6"
      >
        {/* Streak Display */}
        <StreakDisplay />

        {/* Quick Stats */}
        <QuickStats />

        {/* Balance Card (with roommate) */}
        <BalanceCard />

        {/* Recent Expenses */}
        <RecentExpenses />
      </motion.div>

      {/* Quick Add Modal */}
      <QuickAddBar />

      {/* Level Up Celebration */}
      <LevelUpModal
        isOpen={showLevelUp}
        onClose={closeLevelUp}
        newLevel={newLevel}
      />
    </AppShell>
  );
}
