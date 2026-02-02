'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { GlassCard, AnimatedButton, Input, Mail, Lock, User, ArrowRight, Eye, EyeOff } from '@/components/ui';
import { createClient } from '@/lib/supabase/client';

interface AuthFormProps {
  mode: 'login' | 'signup';
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const isLogin = mode === 'login';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const supabase = createClient();

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        router.push('/dashboard');
        router.refresh();
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              name,
            },
          },
        });

        if (error) throw error;

        if (data.user) {
          const { error: profileError } = await supabase.from('profiles').insert({
            id: data.user.id,
            name,
            email,
            color_theme: 'teal',
          });

          if (profileError) console.error('Profile creation error:', profileError);

          const { error: gamificationError } = await supabase
            .from('user_gamification')
            .insert({
              user_id: data.user.id,
              xp: 0,
              level: 1,
              current_streak: 0,
              longest_streak: 0,
              streak_freezes: 1,
            });

          if (gamificationError)
            console.error('Gamification creation error:', gamificationError);

          router.push('/onboarding');
          router.refresh();
        }
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-sm mx-auto"
    >
      <GlassCard variant="elevated" padding="xl">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.1 }}
            className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-accent to-accent-muted flex items-center justify-center"
          >
            <span className="text-bg-primary font-bold text-xl">R</span>
          </motion.div>
          <h1 className="text-xl font-semibold text-heading">
            {isLogin ? 'Welcome back' : 'Create account'}
          </h1>
          <p className="text-sm text-text-tertiary mt-1">
            {isLogin
              ? 'Sign in to continue tracking'
              : 'Start your budgeting journey'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <Input
              label="Name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="What should we call you?"
              icon={<User size={18} />}
              required
            />
          )}

          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            icon={<Mail size={18} />}
            required
          />

          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            icon={<Lock size={18} />}
            suffix={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="p-1 hover:text-text-primary transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            }
            required
          />

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-lg bg-danger/10 border border-danger/20"
            >
              <p className="text-sm text-danger">{error}</p>
            </motion.div>
          )}

          <AnimatedButton
            type="submit"
            variant="primary"
            fullWidth
            size="lg"
            loading={isLoading}
            iconRight={<ArrowRight size={18} />}
          >
            {isLogin ? 'Sign In' : 'Create Account'}
          </AnimatedButton>
        </form>

        {/* Switch mode */}
        <p className="text-center mt-6 text-sm text-text-tertiary">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
          <a
            href={isLogin ? '/signup' : '/login'}
            className="text-accent hover:text-accent-muted transition-colors font-medium"
          >
            {isLogin ? 'Sign up' : 'Sign in'}
          </a>
        </p>
      </GlassCard>
    </motion.div>
  );
}
