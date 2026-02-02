'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { AppShell } from '@/components/layout';
import { BudgetOverview, BudgetCard, SpendingChart, AddBudgetModal } from '@/components/budget';
import { QuickAddBar } from '@/components/expenses';
import { AnimatedButton } from '@/components/ui';
import { useStore } from '@/store';
import { getCurrentMonth } from '@/lib/formatters';

export default function BudgetsPage() {
  const { budgets, expenses } = useStore();
  const [showAddModal, setShowAddModal] = useState(false);

  const currentMonth = getCurrentMonth();

  // Get monthly budgets with spent amounts
  const budgetsWithSpent = useMemo(() => {
    const monthlyBudgets = budgets.filter((b) => b.month === currentMonth);
    const monthlyExpenses = expenses.filter((e) =>
      e.date.startsWith(currentMonth)
    );

    return monthlyBudgets.map((budget) => {
      const spent = monthlyExpenses
        .filter((e) => e.category === budget.category)
        .reduce((sum, e) => sum + e.amount, 0);
      return { budget, spent };
    });
  }, [budgets, expenses, currentMonth]);

  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-6 pb-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Budgets</h1>
          <AnimatedButton
            variant="primary"
            size="sm"
            onClick={() => setShowAddModal(true)}
          >
            + Add Budget
          </AnimatedButton>
        </div>

        {/* Overview */}
        <BudgetOverview />

        {/* Budget Cards */}
        {budgetsWithSpent.length > 0 && (
          <div className="space-y-3">
            <h2 className="font-semibold">Categories</h2>
            {budgetsWithSpent.map(({ budget, spent }) => (
              <BudgetCard
                key={budget.id}
                budget={budget}
                spent={spent}
              />
            ))}
          </div>
        )}

        {/* Spending Chart */}
        <SpendingChart />
      </motion.div>

      {/* Add Budget Modal */}
      <AddBudgetModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />

      <QuickAddBar />
    </AppShell>
  );
}
