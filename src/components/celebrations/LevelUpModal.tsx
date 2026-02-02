'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { AnimatedButton } from '@/components/ui';
import { LEVELS } from '@/constants/gamification';
import { useConfetti } from './ConfettiExplosion';

interface LevelUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  newLevel: number;
}

export function LevelUpModal({ isOpen, onClose, newLevel }: LevelUpModalProps) {
  const { fire } = useConfetti();
  const levelInfo = LEVELS.find((l) => l.level === newLevel) || LEVELS[0];

  useEffect(() => {
    if (isOpen) {
      // Fire confetti when modal opens
      setTimeout(() => fire(), 100);
      setTimeout(() => fire({ origin: { x: 0.3, y: 0.5 } }), 300);
      setTimeout(() => fire({ origin: { x: 0.7, y: 0.5 } }), 500);
    }
  }, [isOpen, fire]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 50 }}
            transition={{ type: 'spring', damping: 15 }}
            className="relative glass-strong p-8 rounded-3xl text-center max-w-sm mx-4 glow-primary"
          >
            {/* Level badge */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', delay: 0.2, damping: 10 }}
              className="w-24 h-24 mx-auto mb-6 rounded-full gradient-primary flex items-center justify-center"
            >
              <span className="text-4xl font-bold text-white">{newLevel}</span>
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-bold mb-2 text-glow-primary"
            >
              Level Up!
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-accent-primary mb-2"
            >
              You are now a {levelInfo.title}
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-foreground-muted mb-8"
            >
              Keep tracking your expenses to reach the next level!
            </motion.p>

            {/* Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <AnimatedButton onClick={onClose} variant="primary" size="lg">
                Awesome! 🎉
              </AnimatedButton>
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
