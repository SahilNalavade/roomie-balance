'use client';

import { motion } from 'framer-motion';
import { GlassCard, ArrowDownRight, ArrowUpRight, Calendar, Receipt, type LucideIcon } from '@/components/ui';
import { formatCurrency, getCurrentMonth } from '@/lib/formatters';
import { useStore } from '@/store';
import { useMemo } from 'react';

interface StatItem {
  label: string;
  value: string;
  subValue?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down' | 'neutral';
  accentColor: string;
}

export function QuickStats() {
  const { expenses, budgets } = useStore();

  const stats = useMemo(() => {
    const currentMonth = getCurrentMonth();
    const monthlyExpenses = expenses.filter((e) => e.date.startsWith(currentMonth));
    const totalSpent = monthlyExpenses.reduce((sum, e) => sum + e.amount, 0);
    const totalBudget = budgets
      .filter((b) => b.month === currentMonth)
      .reduce((sum, b) => sum + b.monthly_limit, 0);
    const moneyKept = totalBudget > 0 ? totalBudget - totalSpent : 0;
    const today = new Date().toISOString().split('T')[0];
    const todayExpenses = expenses.filter((e) => e.date === today);
    const todayTotal = todayExpenses.reduce((sum, e) => sum + e.amount, 0);

    return { totalSpent, totalBudget, moneyKept, todayTotal, expenseCount: monthlyExpenses.length };
  }, [expenses, budgets]);

  const statItems: StatItem[] = [
    {
      label: 'Spent this month',
      value: formatCurrency(stats.totalSpent),
      icon: ArrowDownRight,
      trend: 'down',
      accentColor: 'text-danger',
    },
    {
      label: 'You keep',
      value: formatCurrency(Math.max(stats.moneyKept, 0)),
      icon: ArrowUpRight,
      trend: stats.moneyKept >= 0 ? 'up' : 'down',
      accentColor: stats.moneyKept >= 0 ? 'text-success' : 'text-danger',
    },
    {
      label: 'Today',
      value: formatCurrency(stats.todayTotal),
      icon: Calendar,
      trend: 'neutral',
      accentColor: 'text-accent',
    },
    {
      label: 'Transactions',
      value: stats.expenseCount.toString(),
      icon: Receipt,
      trend: 'neutral',
      accentColor: 'text-text-secondary',
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 gap-3"
    >
      {statItems.map((stat) => {
        const Icon = stat.icon;
        return (
          <motion.div key={stat.label} variants={item}>
            <GlassCard variant="default" padding="md" interactive>
              <div className="flex items-center justify-between mb-3">
                <div className={`icon-container icon-container-sm bg-bg-tertiary rounded-lg`}>
                  <Icon size={16} className="text-text-tertiary" />
                </div>
                {stat.trend && stat.trend !== 'neutral' && (
                  <span className={`badge ${stat.trend === 'up' ? 'badge-success' : 'badge-danger'}`}>
                    {stat.trend === 'up' ? '+' : '-'}
                  </span>
                )}
              </div>
              <p className={`text-xl font-semibold text-mono ${stat.accentColor}`}>
                {stat.value}
              </p>
              <p className="text-xs text-text-tertiary mt-1">{stat.label}</p>
            </GlassCard>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
