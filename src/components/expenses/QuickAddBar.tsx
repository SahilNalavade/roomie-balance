'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Modal, AnimatedButton, Input, getCategoryIcon, Check, Users, Zap } from '@/components/ui';
import { useStore } from '@/store';
import { useStreak, useXP, useCelebration, useHaptics } from '@/hooks';
import { CATEGORIES } from '@/constants/categories';
import { XP_REWARDS } from '@/constants/gamification';
import { createClient } from '@/lib/supabase/client';
import { getTodayDate } from '@/lib/formatters';

export function QuickAddBar() {
  const { isQuickAddOpen, setQuickAddOpen, user, household, addExpense } = useStore();
  const { checkAndUpdateStreak } = useStreak();
  const { addXP } = useXP();
  const { celebrateExpense } = useCelebration();
  const { successFeedback } = useHaptics();

  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [isShared, setIsShared] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const handleClose = () => {
    setQuickAddOpen(false);
    setAmount('');
    setCategory('');
    setDescription('');
    setIsShared(false);
  };

  const handleSubmit = async () => {
    if (!amount || !category || !user) return;

    setIsLoading(true);
    const supabase = createClient();

    try {
      const expenseData = {
        user_id: user.id,
        household_id: household?.id || null,
        amount: parseFloat(amount),
        category,
        description: description || CATEGORIES.find((c) => c.id === category)?.name || '',
        date: getTodayDate(),
        is_shared: isShared,
        split_id: null,
      };

      const { data, error } = await supabase
        .from('expenses')
        .insert(expenseData)
        .select()
        .single();

      if (error) throw error;

      addExpense(data);
      await checkAndUpdateStreak();

      const xpAmount = isShared ? XP_REWARDS.LOG_SPLIT_EXPENSE : XP_REWARDS.LOG_EXPENSE;
      await addXP(xpAmount);

      successFeedback();
      celebrateExpense(xpAmount);

      handleClose();
    } catch (error) {
      console.error('Error adding expense:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const xpAmount = isShared ? XP_REWARDS.LOG_SPLIT_EXPENSE : XP_REWARDS.LOG_EXPENSE;

  return (
    <Modal
      isOpen={isQuickAddOpen}
      onClose={handleClose}
      title="Add Expense"
      description="Track your spending and earn XP"
    >
      <div className="space-y-6">
        {/* Amount Input */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Amount
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-text-tertiary font-light">
              ₹
            </span>
            <input
              ref={inputRef}
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              className="w-full pl-12 pr-4 py-4 text-4xl font-semibold text-mono bg-bg-tertiary border border-[var(--glass-border)] rounded-2xl focus:outline-none focus:border-accent focus:ring-2 focus:ring-[var(--accent-dim)] transition-all"
              autoFocus
            />
          </div>
        </div>

        {/* Category Selection */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-3">
            Category
          </label>
          <div className="grid grid-cols-5 gap-2">
            {CATEGORIES.map((cat) => {
              const Icon = getCategoryIcon(cat.id);
              const isSelected = category === cat.id;

              return (
                <motion.button
                  key={cat.id}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setCategory(cat.id)}
                  className={`
                    relative p-3 rounded-xl flex flex-col items-center gap-1.5 transition-all
                    ${isSelected
                      ? 'bg-accent/15 ring-1 ring-accent'
                      : 'bg-bg-tertiary hover:bg-bg-elevated'
                    }
                  `}
                >
                  <div
                    className="icon-container icon-container-sm rounded-lg"
                    style={{
                      backgroundColor: isSelected ? `${cat.color}25` : 'var(--bg-elevated)',
                    }}
                  >
                    <Icon
                      size={16}
                      style={{ color: isSelected ? cat.color : 'var(--text-tertiary)' }}
                    />
                  </div>
                  <span className={`text-[10px] font-medium truncate w-full text-center ${
                    isSelected ? 'text-accent' : 'text-text-tertiary'
                  }`}>
                    {cat.name}
                  </span>
                  {isSelected && (
                    <motion.div
                      layoutId="category-check"
                      className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full flex items-center justify-center"
                    >
                      <Check size={10} className="text-bg-primary" strokeWidth={3} />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Description */}
        <Input
          label="Note (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What was this for?"
        />

        {/* Split Toggle */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsShared(!isShared)}
          className={`
            w-full flex items-center justify-between p-4 rounded-xl transition-all
            ${isShared
              ? 'bg-accent/10 border border-accent/30'
              : 'bg-bg-tertiary border border-[var(--glass-border)]'
            }
          `}
        >
          <div className="flex items-center gap-3">
            <div className={`icon-container icon-container-md rounded-xl ${
              isShared ? 'bg-accent/20' : 'bg-bg-elevated'
            }`}>
              <Users size={18} className={isShared ? 'text-accent' : 'text-text-tertiary'} />
            </div>
            <div className="text-left">
              <p className={`font-medium text-sm ${isShared ? 'text-accent' : ''}`}>
                Split with roommate
              </p>
              <p className="text-xs text-text-tertiary">
                50/50 split • +{XP_REWARDS.LOG_SPLIT_EXPENSE} XP
              </p>
            </div>
          </div>
          <div
            className={`
              w-12 h-7 rounded-full p-1 transition-colors
              ${isShared ? 'bg-accent' : 'bg-bg-elevated'}
            `}
          >
            <motion.div
              animate={{ x: isShared ? 20 : 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className="w-5 h-5 rounded-full bg-white shadow-sm"
            />
          </div>
        </motion.button>

        {/* Submit Button */}
        <AnimatedButton
          variant="primary"
          fullWidth
          size="lg"
          loading={isLoading}
          disabled={!amount || !category}
          onClick={handleSubmit}
          icon={<Zap size={18} />}
        >
          Add Expense • +{xpAmount} XP
        </AnimatedButton>
      </div>
    </Modal>
  );
}
