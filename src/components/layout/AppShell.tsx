'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Header } from './Header';
import { BottomNav } from './BottomNav';
import { ToastContainer } from '@/components/ui';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen min-h-[100dvh] ambient-bg flex flex-col">
      <Header />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="flex-1 overflow-y-auto pb-24 px-4 pt-4 relative z-10"
      >
        <div className="max-w-lg mx-auto">
          {children}
        </div>
      </motion.main>
      <BottomNav />
      <ToastContainer />
    </div>
  );
}
