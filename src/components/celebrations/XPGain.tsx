'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

interface XPGainProps {
  amount: number;
  trigger: boolean;
  onComplete?: () => void;
}

export function XPGain({ amount, trigger, onComplete }: XPGainProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (trigger && amount > 0) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
        onComplete?.();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [trigger, amount, onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 0, scale: 0.5 }}
          animate={{ opacity: 1, y: -40, scale: 1 }}
          exit={{ opacity: 0, y: -80, scale: 0.8 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none"
        >
          <span className="text-2xl font-bold text-glow-primary text-accent-primary">
            +{amount} XP
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Floating XP indicator that can be positioned
export function FloatingXP({
  amount,
  x,
  y,
  onComplete
}: {
  amount: number;
  x: number;
  y: number;
  onComplete?: () => void;
}) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.();
    }, 1500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1, y: 0, scale: 1 }}
      animate={{ opacity: 0, y: -60, scale: 1.2 }}
      transition={{ duration: 1.5, ease: 'easeOut' }}
      className="fixed z-50 pointer-events-none"
      style={{ left: x, top: y }}
    >
      <span className="text-lg font-bold text-accent-primary text-glow-primary">
        +{amount} XP
      </span>
    </motion.div>
  );
}
