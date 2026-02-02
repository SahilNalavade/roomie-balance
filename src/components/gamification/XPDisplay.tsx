'use client';

import { motion } from 'framer-motion';
import { GlassCard, ProgressBar, Zap, Receipt, Users, CheckCircle } from '@/components/ui';
import { useXP } from '@/hooks';
import { formatNumber } from '@/lib/formatters';

export function XPDisplay() {
  const { xp, level, levelTitle, progress, xpToNextLevel } = useXP();

  return (
    <GlassCard variant="accent" padding="lg">
      <div className="flex items-center gap-4 mb-5">
        {/* Level Badge */}
        <motion.div
          whileHover={{ scale: 1.05, rotate: 5 }}
          className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-accent-muted flex items-center justify-center shadow-lg"
          style={{ boxShadow: '0 0 30px rgba(94, 234, 212, 0.3)' }}
        >
          <span className="text-2xl font-bold text-bg-primary">{level}</span>
        </motion.div>

        <div className="flex-1">
          <h3 className="text-lg font-semibold">{levelTitle}</h3>
          <p className="text-sm text-text-tertiary text-mono">
            {formatNumber(xp)} XP total
          </p>
        </div>
      </div>

      {/* Progress to next level */}
      <div className="mb-5">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-text-tertiary">Level {level + 1}</span>
          <span className="text-accent font-medium text-mono">
            {xpToNextLevel > 0 ? `${formatNumber(xpToNextLevel)} XP to go` : 'Max level!'}
          </span>
        </div>
        <ProgressBar progress={progress} height={8} />
      </div>

      {/* XP breakdown */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { icon: Receipt, label: 'Expense', xp: '+10', color: 'text-accent' },
          { icon: Users, label: 'Split', xp: '+15', color: 'text-info' },
          { icon: CheckCircle, label: 'Settle', xp: '+25', color: 'text-success' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="text-center p-3 rounded-xl bg-bg-tertiary/50">
              <Icon size={18} className={`mx-auto mb-1.5 ${item.color}`} />
              <p className={`text-sm font-semibold text-mono ${item.color}`}>{item.xp}</p>
              <p className="text-[10px] text-text-tertiary">{item.label}</p>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
