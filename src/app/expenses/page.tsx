'use client';

import { motion } from 'framer-motion';
import { AppShell } from '@/components/layout';
import { ExpenseList, QuickAddBar } from '@/components/expenses';

export default function ExpensesPage() {
  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-4 pb-6"
      >
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Expenses</h1>
        </div>

        <ExpenseList />
      </motion.div>

      <QuickAddBar />
    </AppShell>
  );
}
