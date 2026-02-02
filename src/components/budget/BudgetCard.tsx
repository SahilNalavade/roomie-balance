'use client';

import { motion } from 'framer-motion';
import { GlassCard, ProgressBar, getCategoryIcon, AlertCircle, CheckCircle } from '@/components/ui';
import { formatCurrency } from '@/lib/formatters';
import { getCategoryById } from '@/constants/categories';
import type { Budget } from '@/types';

interface BudgetCardProps {
  budget: Budget;
  spent: number;
  onClick?: () => void;
}

export function BudgetCard({ budget, spent, onClick }: BudgetCardProps) {
  const category = getCategoryById(budget.category);
  const Icon = getCategoryIcon(budget.category);
  const percentage = budget.monthly_limit > 0
    ? (spent / budget.monthly_limit) * 100
    : 0;
  const remaining = Math.max(budget.monthly_limit - spent, 0);
  const isOverBudget = spent > budget.monthly_limit;
  const isNearLimit = percentage >= budget.alert_threshold;

  const status = isOverBudget ? 'danger' : isNearLimit ? 'warning' : 'success';

  return (
    <motion.div whileTap={{ scale: 0.98 }} onClick={onClick}>
      <GlassCard variant="default" padding="md" interactive>
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div
              className="icon-container icon-container-md rounded-xl"
              style={{ backgroundColor: `${category?.color}15` }}
            >
              <Icon size={18} style={{ color: category?.color }} />
            </div>
            <div>
              <p className="font-medium text-sm">{category?.name || budget.category}</p>
              <p className="text-xs text-text-tertiary text-mono">
                {formatCurrency(spent)} / {formatCurrency(budget.monthly_limit)}
              </p>
            </div>
          </div>

          {/* Status badge */}
          <div className={`badge badge-${status}`}>
            {isOverBudget ? (
              <><AlertCircle size={12} /> Over</>
            ) : isNearLimit ? (
              <><AlertCircle size={12} /> Close</>
            ) : (
              <><CheckCircle size={12} /> Good</>
            )}
          </div>
        </div>

        <ProgressBar
          progress={Math.min(percentage, 100)}
          height={6}
          status={status}
        />

        <div className="mt-3 flex justify-between items-center text-sm">
          <span className="text-text-tertiary">
            {isOverBudget ? 'Over by' : 'Remaining'}
          </span>
          <span className={`font-semibold text-mono ${isOverBudget ? 'text-danger' : 'text-success'}`}>
            {isOverBudget
              ? `-${formatCurrency(spent - budget.monthly_limit)}`
              : formatCurrency(remaining)}
          </span>
        </div>
      </GlassCard>
    </motion.div>
  );
}
