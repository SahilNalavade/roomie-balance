'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { GlassCard, getCategoryIcon, Users, ArrowUpRight, ArrowDownRight } from '@/components/ui';
import { useStore } from '@/store';
import { formatCurrency, formatRelativeDate } from '@/lib/formatters';
import { getCategoryById } from '@/constants/categories';

export function SplitList() {
  const { splitExpenses, user } = useStore();

  const unsettledSplits = useMemo(() => {
    return splitExpenses.filter((s) => !s.settled);
  }, [splitExpenses]);

  if (unsettledSplits.length === 0) {
    return (
      <GlassCard variant="default" padding="lg">
        <div className="text-center py-4">
          <div className="icon-container icon-container-xl bg-bg-tertiary rounded-2xl mx-auto mb-3">
            <Users size={28} className="text-text-tertiary" />
          </div>
          <h3 className="font-medium mb-1">No split expenses</h3>
          <p className="text-sm text-text-tertiary">
            When you add a shared expense, it will appear here
          </p>
        </div>
      </GlassCard>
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
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-2"
    >
      {unsettledSplits.map((split) => {
        const category = getCategoryById(split.category);
        const Icon = getCategoryIcon(split.category);
        const isPaidByMe = split.paid_by_user_id === user?.id;
        const myShare =
          split.split_details?.find((d) => d.user_id === user?.id)?.amount || 0;

        return (
          <motion.div key={split.id} variants={item}>
            <GlassCard variant="default" padding="md" interactive>
              <div className="flex items-center gap-3">
                <div
                  className="icon-container icon-container-lg rounded-xl"
                  style={{ backgroundColor: `${category?.color}15` }}
                >
                  <Icon size={20} style={{ color: category?.color }} />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">
                    {split.description || category?.name || 'Split expense'}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs text-text-tertiary mt-0.5">
                    <span>{formatRelativeDate(split.date)}</span>
                    <span>·</span>
                    <span className="flex items-center gap-0.5">
                      {isPaidByMe ? 'You paid' : `${split.paid_by?.name || 'Roommate'} paid`}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-semibold text-sm text-mono">{formatCurrency(split.total_amount)}</p>
                  <p className={`text-xs flex items-center gap-0.5 justify-end ${isPaidByMe ? 'text-success' : 'text-danger'}`}>
                    {isPaidByMe ? (
                      <><ArrowUpRight size={12} /> Get {formatCurrency(split.total_amount - myShare)}</>
                    ) : (
                      <><ArrowDownRight size={12} /> Owe {formatCurrency(myShare)}</>
                    )}
                  </p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
