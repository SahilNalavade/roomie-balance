'use client';

import { motion } from 'framer-motion';

interface ProgressBarProps {
  progress: number;
  height?: number;
  showLabel?: boolean;
  label?: string;
  status?: 'default' | 'success' | 'warning' | 'danger';
  animate?: boolean;
  className?: string;
}

const getStatusFromProgress = (progress: number): 'default' | 'success' | 'warning' | 'danger' => {
  if (progress >= 90) return 'danger';
  if (progress >= 75) return 'warning';
  return 'success';
};

export function ProgressBar({
  progress,
  height = 6,
  showLabel = false,
  label,
  status,
  animate = true,
  className = '',
}: ProgressBarProps) {
  const clampedProgress = Math.min(Math.max(progress, 0), 100);
  const computedStatus = status || getStatusFromProgress(clampedProgress);

  return (
    <div className={className}>
      {showLabel && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-text-secondary">{label}</span>
          <span className="text-sm font-medium text-mono">{Math.round(clampedProgress)}%</span>
        </div>
      )}
      <div
        className={`progress-track ${status ? `progress-${computedStatus}` : ''}`}
        style={{ height }}
      >
        <motion.div
          className="progress-fill h-full"
          initial={animate ? { width: 0 } : false}
          animate={{ width: `${clampedProgress}%` }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>
    </div>
  );
}
