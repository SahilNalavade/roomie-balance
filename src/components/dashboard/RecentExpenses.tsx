'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { GlassCard, ChevronRight, getCategoryIcon, Receipt } from '@/components/ui';
import { useStore } from '@/store';
import { formatCurrency, formatRelativeDate } from '@/lib/formatters';
import { getCategoryById } from '@/constants/categories';

export function RecentExpenses() {
  const { expenses } = useStore();
  const recentExpenses = expenses.slice(0, 5);

  if (recentExpenses.length === 0) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-medium text-text-secondary uppercase tracking-wide">
            Recent Activity
          </h2>
        </div>
        <GlassCard variant="default" padding="lg">
          <div className="text-center py-4">
            <div className="icon-container icon-container-xl bg-bg-tertiary rounded-2xl mx-auto mb-3">
              <Receipt size={28} className="text-text-tertiary" />
            </div>
            <h3 className="font-medium mb-1">No expenses yet</h3>
            <p className="text-sm text-text-tertiary">
              Tap the + button to add your first expense
            </p>
          </div>
        </GlassCard>
      </div>
    );
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const item = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0 },
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium text-text-secondary uppercase tracking-wide">
          Recent Activity
        </h2>
        <Link
          href="/expenses"
          className="text-xs text-accent hover:text-accent-muted transition-colors flex items-center gap-0.5"
        >
          See all
          <ChevronRight size={14} />
        </Link>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-2"
      >
        {recentExpenses.map((expense) => {
          const category = getCategoryById(expense.category);
          const Icon = getCategoryIcon(expense.category);

          return (
            <motion.div key={expense.id} variants={item}>
              <GlassCard variant="default" padding="sm" interactive>
                <div className="flex items-center gap-3">
                  {/* Icon */}
                  <div
                    className="icon-container icon-container-md rounded-xl"
                    style={{ backgroundColor: `${category?.color}15` }}
                  >
                    <Icon size={18} style={{ color: category?.color }} />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">
                      {expense.description || category?.name || 'Expense'}
                    </p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-xs text-text-tertiary">
                        {formatRelativeDate(expense.date)}
                      </span>
                      {expense.is_shared && (
                        <>
                          <span className="text-text-quaternary">·</span>
                          <span className="text-xs text-accent">Shared</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Amount */}
                  <p className="font-semibold text-sm text-mono text-danger">
                    -{formatCurrency(expense.amount)}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
