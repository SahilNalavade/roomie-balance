'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { AnimatedButton, Zap, Users, Flame, Trophy, ArrowRight, ChevronRight } from '@/components/ui';
import { createClient } from '@/lib/supabase/client';

const features = [
  {
    icon: Zap,
    title: 'Smart Tracking',
    description: 'Log expenses in seconds',
  },
  {
    icon: Users,
    title: 'Easy Splitting',
    description: 'Split bills effortlessly',
  },
  {
    icon: Flame,
    title: 'Daily Streaks',
    description: 'Build financial habits',
  },
  {
    icon: Trophy,
    title: 'Achievements',
    description: 'Earn rewards & level up',
  },
];

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        router.push('/dashboard');
      }
    };
    checkAuth();
  }, [router]);

  return (
    <div className="min-h-screen ambient-bg flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Ambient glow effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/8 rounded-full blur-[80px]"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="text-center max-w-md relative z-10"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
          className="mb-8"
        >
          <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-accent to-accent-muted flex items-center justify-center shadow-lg animate-glow">
            <span className="text-bg-primary font-bold text-3xl">R</span>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-4xl sm:text-5xl font-bold text-display mb-4"
        >
          <span className="text-gradient">RoomieBalance</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-text-secondary text-lg mb-10"
        >
          Track budgets, split expenses, and earn rewards together
        </motion.p>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-2 gap-3 mb-10"
        >
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                className="card p-4 text-left"
              >
                <div className="icon-container icon-container-sm bg-accent/10 rounded-lg mb-3">
                  <Icon size={16} className="text-accent" />
                </div>
                <p className="font-medium text-sm">{feature.title}</p>
                <p className="text-xs text-text-tertiary mt-0.5">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="space-y-3"
        >
          <AnimatedButton
            variant="primary"
            fullWidth
            size="lg"
            onClick={() => router.push('/signup')}
            iconRight={<ArrowRight size={18} />}
          >
            Get Started
          </AnimatedButton>

          <AnimatedButton
            variant="ghost"
            fullWidth
            size="lg"
            onClick={() => router.push('/login')}
            iconRight={<ChevronRight size={18} />}
          >
            I have an account
          </AnimatedButton>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-xs text-text-quaternary mt-8"
        >
          Built for roommates who want to stay on top of finances
        </motion.p>
      </motion.div>
    </div>
  );
}
