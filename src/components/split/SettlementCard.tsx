'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassCard, AnimatedButton, Modal, Input, CheckCircle, ArrowRight, Zap, Avatar } from '@/components/ui';
import { useStore } from '@/store';
import { useXP, useCelebration } from '@/hooks';
import { formatCurrency } from '@/lib/formatters';
import { calculateBalance } from '@/lib/settlements';
import { createClient } from '@/lib/supabase/client';
import { XP_REWARDS } from '@/constants/gamification';

export function SettlementCard() {
  const { user, householdMembers, household, splitExpenses, setSplitExpenses } =
    useStore();
  const { addXP } = useXP();
  const { celebrateSettlement } = useCelebration();

  const [showSettleModal, setShowSettleModal] = useState(false);
  const [settleNote, setSettleNote] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const roommate = householdMembers.find((m) => m.id !== user?.id);

  if (!roommate || !user) {
    return null;
  }

  const balance = calculateBalance(splitExpenses, [], user.id, roommate.id);
  const isOwing = balance < 0;
  const amount = Math.abs(balance);

  if (amount < 1) {
    return (
      <GlassCard variant="default" padding="lg">
        <div className="text-center py-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="icon-container icon-container-xl bg-success/15 rounded-2xl mx-auto mb-4"
          >
            <CheckCircle size={32} className="text-success" />
          </motion.div>
          <h3 className="text-lg font-semibold text-success mb-1">
            All Settled Up!
          </h3>
          <p className="text-sm text-text-tertiary">
            No outstanding balances with {roommate.name}
          </p>
        </div>
      </GlassCard>
    );
  }

  const handleSettle = async () => {
    if (!household) return;

    setIsLoading(true);
    const supabase = createClient();

    try {
      const settlementData = {
        household_id: household.id,
        from_user_id: isOwing ? user.id : roommate.id,
        to_user_id: isOwing ? roommate.id : user.id,
        amount,
        date: new Date().toISOString().split('T')[0],
        note: settleNote || null,
      };

      const { error: settlementError } = await supabase
        .from('settlements')
        .insert(settlementData);

      if (settlementError) throw settlementError;

      const unsettledIds = splitExpenses
        .filter((s) => !s.settled)
        .map((s) => s.id);

      if (unsettledIds.length > 0) {
        const { error: updateError } = await supabase
          .from('split_expenses')
          .update({ settled: true })
          .in('id', unsettledIds);

        if (updateError) throw updateError;

        setSplitExpenses(
          splitExpenses.map((s) =>
            unsettledIds.includes(s.id) ? { ...s, settled: true } : s
          )
        );
      }

      await addXP(XP_REWARDS.COMPLETE_SETTLEMENT);
      celebrateSettlement();

      setShowSettleModal(false);
      setSettleNote('');
    } catch (error) {
      console.error('Error settling up:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <GlassCard variant="accent" padding="lg">
        <div className="flex items-center gap-4 mb-4">
          <Avatar name={roommate.name} size="lg" />
          <div>
            <p className="text-xs text-text-tertiary">
              {isOwing ? 'You owe' : `${roommate.name} owes you`}
            </p>
            <motion.p
              key={amount}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className={`text-2xl font-bold text-mono ${
                isOwing ? 'text-danger' : 'text-success'
              }`}
            >
              {formatCurrency(amount)}
            </motion.p>
          </div>
        </div>

        <AnimatedButton
          variant={isOwing ? 'danger' : 'success'}
          fullWidth
          onClick={() => setShowSettleModal(true)}
          iconRight={<ArrowRight size={18} />}
        >
          {isOwing ? 'Settle Up' : 'Record Payment'}
        </AnimatedButton>
      </GlassCard>

      {/* Settlement Modal */}
      <Modal
        isOpen={showSettleModal}
        onClose={() => setShowSettleModal(false)}
        title="Settle Up"
        description={`${isOwing ? "You're paying" : `${roommate.name} is paying you`}`}
      >
        <div className="space-y-5">
          <div className="text-center py-4">
            <p className="text-4xl font-bold text-mono text-accent">
              {formatCurrency(amount)}
            </p>
          </div>

          <Input
            label="Note (optional)"
            value={settleNote}
            onChange={(e) => setSettleNote(e.target.value)}
            placeholder="e.g., Cash, UPI, Bank transfer"
          />

          <div className="p-3 rounded-xl bg-accent/10 border border-accent/20">
            <p className="text-center text-sm text-accent flex items-center justify-center gap-2">
              <Zap size={16} />
              +{XP_REWARDS.COMPLETE_SETTLEMENT} XP for settling up!
            </p>
          </div>

          <div className="flex gap-3">
            <AnimatedButton
              variant="ghost"
              onClick={() => setShowSettleModal(false)}
              className="flex-1"
            >
              Cancel
            </AnimatedButton>
            <AnimatedButton
              variant="success"
              onClick={handleSettle}
              loading={isLoading}
              className="flex-1"
            >
              Confirm
            </AnimatedButton>
          </div>
        </div>
      </Modal>
    </>
  );
}
