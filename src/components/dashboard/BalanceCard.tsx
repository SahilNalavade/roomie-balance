'use client';

import { motion } from 'framer-motion';
import { GlassCard, AnimatedButton, Users, ArrowRight, CheckCircle, Avatar } from '@/components/ui';
import { formatCurrency } from '@/lib/formatters';
import { useStore } from '@/store';
import { useMemo } from 'react';
import { calculateBalance } from '@/lib/settlements';
import Link from 'next/link';

export function BalanceCard() {
  const { user, householdMembers, splitExpenses } = useStore();

  const roommate = useMemo(() => {
    return householdMembers.find((m) => m.id !== user?.id);
  }, [householdMembers, user]);

  const balance = useMemo(() => {
    if (!user || !roommate) return 0;
    return calculateBalance(splitExpenses, [], user.id, roommate.id);
  }, [user, roommate, splitExpenses]);

  if (!roommate) {
    return (
      <GlassCard variant="elevated" padding="lg">
        <div className="text-center py-2">
          <div className="icon-container icon-container-xl bg-bg-tertiary rounded-2xl mx-auto mb-4">
            <Users size={28} className="text-text-tertiary" />
          </div>
          <h3 className="text-base font-semibold mb-1">No roommate yet</h3>
          <p className="text-sm text-text-tertiary mb-4">
            Invite your roommate to start splitting expenses
          </p>
          <Link href="/settings/household">
            <AnimatedButton variant="secondary" size="sm" iconRight={<ArrowRight size={16} />}>
              Set up household
            </AnimatedButton>
          </Link>
        </div>
      </GlassCard>
    );
  }

  const isOwing = balance < 0;
  const balanceAmount = Math.abs(balance);
  const isSettled = balanceAmount < 1;

  return (
    <GlassCard
      variant={isSettled ? 'default' : 'accent'}
      padding="lg"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <Avatar name={roommate.name} size="lg" />
        <div>
          <p className="text-xs text-text-tertiary uppercase tracking-wide">Balance with</p>
          <p className="font-medium">{roommate.name}</p>
        </div>
      </div>

      {isSettled ? (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex items-center justify-center gap-3 py-3"
        >
          <div className="icon-container icon-container-md bg-success/15 rounded-xl">
            <CheckCircle size={22} className="text-success" />
          </div>
          <span className="text-lg font-medium text-success">All settled up!</span>
        </motion.div>
      ) : (
        <>
          <div className="text-center py-2">
            <p className="text-xs text-text-tertiary mb-1">
              {isOwing ? 'You owe' : `${roommate.name} owes you`}
            </p>
            <motion.p
              key={balanceAmount}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className={`text-3xl font-bold text-mono ${
                isOwing ? 'text-danger' : 'text-success'
              }`}
            >
              {formatCurrency(balanceAmount)}
            </motion.p>
          </div>

          <Link href="/split/settle" className="block mt-4">
            <AnimatedButton
              variant={isOwing ? 'danger' : 'success'}
              fullWidth
              iconRight={<ArrowRight size={18} />}
            >
              {isOwing ? 'Settle Up' : 'Request Payment'}
            </AnimatedButton>
          </Link>
        </>
      )}
    </GlassCard>
  );
}
