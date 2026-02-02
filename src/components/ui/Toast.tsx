'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { useStore } from '@/store';
import { CheckCircle, XCircle, AlertCircle, Trophy } from './Icons';
import type { Toast as ToastType } from '@/types';

const iconMap = {
  success: CheckCircle,
  error: XCircle,
  info: AlertCircle,
  achievement: Trophy,
};

const colorMap = {
  success: {
    bg: 'bg-success/10',
    border: 'border-success/20',
    icon: 'text-success',
  },
  error: {
    bg: 'bg-danger/10',
    border: 'border-danger/20',
    icon: 'text-danger',
  },
  info: {
    bg: 'bg-accent/10',
    border: 'border-accent/20',
    icon: 'text-accent',
  },
  achievement: {
    bg: 'bg-warning/10',
    border: 'border-warning/20',
    icon: 'text-warning',
  },
};

function ToastItem({ toast, onRemove }: { toast: ToastType; onRemove: () => void }) {
  const Icon = iconMap[toast.type];
  const colors = colorMap[toast.type];

  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onRemove]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 50, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 50, scale: 0.9 }}
      transition={{ type: 'spring', damping: 25, stiffness: 400 }}
      className={`
        ${colors.bg}
        border ${colors.border}
        rounded-xl p-4
        backdrop-blur-lg
        min-w-[300px] max-w-sm
        cursor-pointer
        shadow-lg
      `}
      onClick={onRemove}
    >
      <div className="flex items-start gap-3">
        <div className={`${colors.icon} flex-shrink-0 mt-0.5`}>
          <Icon size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm">{toast.message}</p>
          {toast.description && (
            <p className="text-sm text-text-secondary mt-0.5">{toast.description}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function ToastContainer() {
  const { toasts, removeToast } = useStore();

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <ToastItem
            key={toast.id}
            toast={toast}
            onRemove={() => removeToast(toast.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
