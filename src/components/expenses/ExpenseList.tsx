'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard, getCategoryIcon, ChevronDown, Search } from '@/components/ui';
import { useStore } from '@/store';
import { formatCurrency, formatDate, getCurrentMonth } from '@/lib/formatters';
import { getCategoryById, CATEGORIES } from '@/constants/categories';

type FilterType = 'all' | 'personal' | 'shared';

export function ExpenseList() {
  const { expenses } = useStore();
  const [filter, setFilter] = useState<FilterType>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredExpenses = useMemo(() => {
    let filtered = [...expenses];

    if (filter === 'personal') {
      filtered = filtered.filter((e) => !e.is_shared);
    } else if (filter === 'shared') {
      filtered = filtered.filter((e) => e.is_shared);
    }

    if (categoryFilter !== 'all') {
      filtered = filtered.filter((e) => e.category === categoryFilter);
    }

    return filtered;
  }, [expenses, filter, categoryFilter]);

  const groupedExpenses = useMemo(() => {
    const groups: Record<string, typeof expenses> = {};

    filteredExpenses.forEach((expense) => {
      const date = expense.date;
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(expense);
    });

    return Object.entries(groups).sort(
      ([a], [b]) => new Date(b).getTime() - new Date(a).getTime()
    );
  }, [filteredExpenses]);

  const monthlyTotal = useMemo(() => {
    const currentMonth = getCurrentMonth();
    return filteredExpenses
      .filter((e) => e.date.startsWith(currentMonth))
      .reduce((sum, e) => sum + e.amount, 0);
  }, [filteredExpenses]);

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
        {(['all', 'personal', 'shared'] as FilterType[]).map((type) => (
          <motion.button
            key={type}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter(type)}
            className={`
              px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all
              ${filter === type
                ? 'bg-accent text-bg-primary'
                : 'bg-bg-tertiary text-text-secondary hover:bg-bg-elevated'
              }
            `}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </motion.button>
        ))}

        <div className="h-6 w-px bg-[var(--glass-border)] mx-1 self-center" />

        <div className="relative">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="appearance-none pl-4 pr-8 py-2 rounded-full text-sm font-medium bg-bg-tertiary text-text-secondary border-none focus:ring-2 focus:ring-[var(--accent-dim)] cursor-pointer"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" />
        </div>
      </div>

      {/* Monthly Summary */}
      <GlassCard variant="default" padding="md">
        <div className="flex items-center justify-between">
          <span className="text-sm text-text-secondary">This month</span>
          <span className="text-xl font-semibold text-mono text-danger">
            {formatCurrency(monthlyTotal)}
          </span>
        </div>
      </GlassCard>

      {/* Expense Groups */}
      {groupedExpenses.length === 0 ? (
        <GlassCard variant="default" padding="lg">
          <div className="text-center py-6">
            <div className="icon-container icon-container-xl bg-bg-tertiary rounded-2xl mx-auto mb-3">
              <Search size={28} className="text-text-tertiary" />
            </div>
            <h3 className="font-medium mb-1">No expenses found</h3>
            <p className="text-sm text-text-tertiary">
              Try adjusting your filters
            </p>
          </div>
        </GlassCard>
      ) : (
        <div className="space-y-5">
          {groupedExpenses.map(([date, dayExpenses]) => {
            const dayTotal = dayExpenses.reduce((sum, e) => sum + e.amount, 0);

            return (
              <div key={date}>
                <div className="flex items-center justify-between mb-2 px-1">
                  <span className="text-xs font-medium text-text-tertiary uppercase tracking-wide">
                    {formatDate(date)}
                  </span>
                  <span className="text-sm font-semibold text-mono">
                    {formatCurrency(dayTotal)}
                  </span>
                </div>

                <div className="space-y-2">
                  <AnimatePresence mode="popLayout">
                    {dayExpenses.map((expense) => {
                      const category = getCategoryById(expense.category);
                      const Icon = getCategoryIcon(expense.category);
                      const isExpanded = expandedId === expense.id;

                      return (
                        <motion.div
                          key={expense.id}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                        >
                          <GlassCard
                            variant="default"
                            padding="none"
                            interactive
                            onClick={() =>
                              setExpandedId(isExpanded ? null : expense.id)
                            }
                          >
                            <div className="p-3">
                              <div className="flex items-center gap-3">
                                <div
                                  className="icon-container icon-container-md rounded-xl flex-shrink-0"
                                  style={{
                                    backgroundColor: `${category?.color}15`,
                                  }}
                                >
                                  <Icon size={18} style={{ color: category?.color }} />
                                </div>

                                <div className="flex-1 min-w-0">
                                  <p className="font-medium text-sm truncate">
                                    {expense.description ||
                                      category?.name ||
                                      'Expense'}
                                  </p>
                                  <div className="flex items-center gap-1.5 text-xs text-text-tertiary">
                                    <span>{category?.name}</span>
                                    {expense.is_shared && (
                                      <>
                                        <span>·</span>
                                        <span className="text-accent">Shared</span>
                                      </>
                                    )}
                                  </div>
                                </div>

                                <p className="font-semibold text-sm text-mono text-danger flex-shrink-0">
                                  -{formatCurrency(expense.amount)}
                                </p>
                              </div>
                            </div>

                            <AnimatePresence>
                              {isExpanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden border-t border-[var(--glass-border)]"
                                >
                                  <div className="px-3 py-2 text-xs text-text-tertiary">
                                    Added {new Date(expense.created_at).toLocaleString()}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </GlassCard>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
