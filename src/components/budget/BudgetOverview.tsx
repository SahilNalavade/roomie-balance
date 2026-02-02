'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { GlassCard, ProgressRing, TrendingUp, TrendingDown } from '@/components/ui';
import { useStore } from '@/store';
import { formatCurrency, getCurrentMonth } from '@/lib/formatters';

export function BudgetOverview() {
  const { budgets, expenses } = useStore();

  const overview = useMemo(() => {
    const currentMonth = getCurrentMonth();

    const monthlyBudgets = budgets.filter((b) => b.month === currentMonth);
    const monthlyExpenses = expenses.filter((e) =>
      e.date.startsWith(currentMonth)
    );

    const totalBudget = monthlyBudgets.reduce(
      (sum, b) => sum + b.monthly_limit,
      0
    );
    const totalSpent = monthlyExpenses.reduce((sum, e) => sum + e.amount, 0);
    const remaining = Math.max(totalBudget - totalSpent, 0);
    const percentage = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

    return {
      totalBudget,
      totalSpent,
      remaining,
      percentage,
      budgetCount: monthlyBudgets.length,
    };
  }, [budgets, expenses]);

  const ringStatus =
    overview.percentage >= 90 ? 'danger' :
    overview.percentage >= 75 ? 'warning' : 'success';

  if (overview.budgetCount === 0) {
    return (
      <GlassCard variant="default" padding="lg">
        <div className="text-center py-4">
          <div className="icon-container icon-container-xl bg-bg-tertiary rounded-2xl mx-auto mb-3">
            <TrendingUp size={28} className="text-text-tertiary" />
          </div>
          <h3 className="font-medium mb-1">No budgets set</h3>
          <p className="text-sm text-text-tertiary">
            Create budgets to track your spending
          </p>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard variant="accent" padding="lg">
      <div className="flex items-center justify-between">
        {/* Ring */}
        <ProgressRing
          progress={Math.min(overview.percentage, 100)}
          size={90}
          strokeWidth={8}
          status={ringStatus}
          showPercentage={false}
        >
          <div className="text-center">
            <p className="text-xl font-bold text-mono">
              {Math.round(overview.percentage)}%
            </p>
            <p className="text-[10px] text-text-tertiary">used</p>
          </div>
        </ProgressRing>

        {/* Stats */}
        <div className="flex-1 ml-5 space-y-3">
          <div>
            <p className="text-xs text-text-tertiary uppercase tracking-wide">Total Budget</p>
            <p className="text-xl font-semibold text-mono">
              {formatCurrency(overview.totalBudget)}
            </p>
          </div>
          <div className="flex gap-4">
            <div>
              <p className="text-xs text-text-tertiary">Spent</p>
              <p className="text-sm font-semibold text-mono text-danger">
                {formatCurrency(overview.totalSpent)}
              </p>
            </div>
            <div>
              <p className="text-xs text-text-tertiary">Remaining</p>
              <p className="text-sm font-semibold text-mono text-success">
                {formatCurrency(overview.remaining)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Savings message */}
      {overview.remaining > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 rounded-xl bg-success/10 border border-success/20"
        >
          <p className="text-center text-sm text-success font-medium flex items-center justify-center gap-2">
            <TrendingUp size={16} />
            You keep {formatCurrency(overview.remaining)} this month!
          </p>
        </motion.div>
      )}
    </GlassCard>
  );
}
