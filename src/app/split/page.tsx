'use client';

import { motion } from 'framer-motion';
import { AppShell } from '@/components/layout';
import { SplitList, SettlementCard } from '@/components/split';
import { QuickAddBar } from '@/components/expenses';

export default function SplitPage() {
  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-6 pb-6"
      >
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">Split Expenses</h1>
          <p className="text-foreground-muted">Track shared expenses with your roommate</p>
        </div>

        {/* Settlement Card */}
        <SettlementCard />

        {/* Split List */}
        <div>
          <h2 className="font-semibold mb-3">Unsettled Expenses</h2>
          <SplitList />
        </div>
      </motion.div>

      <QuickAddBar />
    </AppShell>
  );
}
