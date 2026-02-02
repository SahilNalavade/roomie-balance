'use client';

import { useState } from 'react';
import { Modal, AnimatedButton, Input } from '@/components/ui';
import { CATEGORIES } from '@/constants/categories';
import { useStore } from '@/store';
import { createClient } from '@/lib/supabase/client';
import { getCurrentMonth } from '@/lib/formatters';
import { motion } from 'framer-motion';

interface AddBudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddBudgetModal({ isOpen, onClose }: AddBudgetModalProps) {
  const { user, budgets, setBudgets } = useStore();
  const [category, setCategory] = useState('');
  const [limit, setLimit] = useState('');
  const [threshold, setThreshold] = useState('75');
  const [isLoading, setIsLoading] = useState(false);

  const existingCategories = budgets
    .filter((b) => b.month === getCurrentMonth())
    .map((b) => b.category);

  const availableCategories = CATEGORIES.filter(
    (c) => !existingCategories.includes(c.id)
  );

  const handleSubmit = async () => {
    if (!category || !limit || !user) return;

    setIsLoading(true);
    const supabase = createClient();

    try {
      const budgetData = {
        user_id: user.id,
        category,
        monthly_limit: parseFloat(limit),
        month: getCurrentMonth(),
        alert_threshold: parseInt(threshold),
      };

      const { data, error } = await supabase
        .from('budgets')
        .insert(budgetData)
        .select()
        .single();

      if (error) throw error;

      setBudgets([...budgets, data]);
      handleClose();
    } catch (error) {
      console.error('Error creating budget:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setCategory('');
    setLimit('');
    setThreshold('75');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create Budget">
      <div className="space-y-6">
        {/* Category Selection */}
        <div>
          <label className="block text-sm font-medium text-foreground-muted mb-2">
            Category
          </label>
          {availableCategories.length === 0 ? (
            <p className="text-foreground-muted text-sm py-4 text-center">
              All categories have budgets set for this month.
            </p>
          ) : (
            <div className="grid grid-cols-4 gap-2">
              {availableCategories.map((cat) => (
                <motion.button
                  key={cat.id}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCategory(cat.id)}
                  className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-all ${
                    category === cat.id
                      ? 'bg-accent-primary/20 ring-2 ring-accent-primary'
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                >
                  <span className="text-2xl">{cat.icon}</span>
                  <span className="text-xs truncate w-full text-center">
                    {cat.name}
                  </span>
                </motion.button>
              ))}
            </div>
          )}
        </div>

        {/* Budget Limit */}
        <div>
          <label className="block text-sm font-medium text-foreground-muted mb-2">
            Monthly Limit
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-foreground-muted">
              ₹
            </span>
            <input
              type="number"
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
              placeholder="5000"
              className="w-full pl-10 pr-4 py-3 text-xl font-bold bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20"
            />
          </div>
        </div>

        {/* Alert Threshold */}
        <div>
          <label className="block text-sm font-medium text-foreground-muted mb-2">
            Alert me at {threshold}% spent
          </label>
          <input
            type="range"
            min="50"
            max="95"
            step="5"
            value={threshold}
            onChange={(e) => setThreshold(e.target.value)}
            className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-foreground-muted mt-1">
            <span>50%</span>
            <span>95%</span>
          </div>
        </div>

        {/* Submit */}
        <AnimatedButton
          variant="primary"
          fullWidth
          size="lg"
          loading={isLoading}
          disabled={!category || !limit || availableCategories.length === 0}
          onClick={handleSubmit}
        >
          Create Budget
        </AnimatedButton>
      </div>
    </Modal>
  );
}
