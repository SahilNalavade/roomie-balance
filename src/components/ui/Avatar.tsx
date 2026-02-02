'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';

interface AvatarProps {
  name?: string | null;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

// Premium gradient pairs - sophisticated color combinations
const GRADIENT_PAIRS = [
  ['#667eea', '#764ba2'], // Purple dream
  ['#f093fb', '#f5576c'], // Pink sunset
  ['#4facfe', '#00f2fe'], // Ocean blue
  ['#43e97b', '#38f9d7'], // Mint fresh
  ['#fa709a', '#fee140'], // Peach glow
  ['#a8edea', '#fed6e3'], // Soft pastels
  ['#ff9a9e', '#fecfef'], // Rose quartz
  ['#ffecd2', '#fcb69f'], // Warm sand
  ['#a18cd1', '#fbc2eb'], // Lavender mist
  ['#fad0c4', '#ffd1ff'], // Cotton candy
  ['#89f7fe', '#66a6ff'], // Sky blue
  ['#cd9cf2', '#f6f3ff'], // Soft violet
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function getGradientFromName(name: string): [string, string] {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % GRADIENT_PAIRS.length;
  return GRADIENT_PAIRS[index] as [string, string];
}

const sizeClasses = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-xl',
};

const iconSizes = {
  sm: 14,
  md: 16,
  lg: 20,
  xl: 28,
};

export function Avatar({ name, size = 'md', className = '' }: AvatarProps) {
  const { initials, gradient } = useMemo(() => {
    if (!name) {
      return { initials: null, gradient: GRADIENT_PAIRS[0] };
    }
    return {
      initials: getInitials(name),
      gradient: getGradientFromName(name),
    };
  }, [name]);

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`
        ${sizeClasses[size]}
        rounded-xl
        flex items-center justify-center
        font-semibold text-white
        shadow-lg
        select-none
        ${className}
      `}
      style={{
        background: `linear-gradient(135deg, ${gradient[0]} 0%, ${gradient[1]} 100%)`,
      }}
    >
      {initials ? (
        <span className="drop-shadow-sm">{initials}</span>
      ) : (
        <User size={iconSizes[size]} className="opacity-80" />
      )}
    </motion.div>
  );
}
