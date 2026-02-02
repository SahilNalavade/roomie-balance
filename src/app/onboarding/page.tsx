'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { GlassCard, AnimatedButton, Input, Users, Home, ChevronLeft } from '@/components/ui';
import { createClient } from '@/lib/supabase/client';

export default function OnboardingPage() {
  const router = useRouter();
  const [householdOption, setHouseholdOption] = useState<'create' | 'join' | null>(null);
  const [householdName, setHouseholdName] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleHouseholdSetup = async () => {
    if (householdOption === 'create' && !householdName) return;
    if (householdOption === 'join' && !inviteCode) return;

    setIsLoading(true);
    setError('');
    const supabase = createClient();

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      if (householdOption === 'create') {
        const code = Math.random().toString(36).substring(2, 8).toUpperCase();

        const { data: household, error: createError } = await supabase
          .from('households')
          .insert({
            name: householdName,
            invite_code: code,
          })
          .select()
          .single();

        if (createError) throw createError;

        const { error: memberError } = await supabase
          .from('household_members')
          .insert({
            household_id: household.id,
            user_id: user.id,
          });

        if (memberError) throw memberError;
      } else if (householdOption === 'join') {
        const { data: household, error: findError } = await supabase
          .from('households')
          .select()
          .eq('invite_code', inviteCode.toUpperCase())
          .maybeSingle();

        if (findError || !household) {
          setError('Invalid invite code. Please try again.');
          setIsLoading(false);
          return;
        }

        const { data: existingMember } = await supabase
          .from('household_members')
          .select()
          .eq('household_id', household.id)
          .eq('user_id', user.id)
          .maybeSingle();

        if (existingMember) {
          setError('You are already a member of this household.');
          setIsLoading(false);
          return;
        }

        const { error: joinError } = await supabase
          .from('household_members')
          .insert({
            household_id: household.id,
            user_id: user.id,
          });

        if (joinError) throw joinError;
      }

      router.push('/dashboard');
      router.refresh();
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Something went wrong';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const skipHousehold = () => {
    router.push('/dashboard');
    router.refresh();
  };

  return (
    <div className="min-h-screen ambient-bg flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        <GlassCard variant="elevated" padding="xl">
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-accent to-accent-muted flex items-center justify-center mb-4"
            >
              <Users size={28} className="text-bg-primary" />
            </motion.div>
            <h1 className="text-xl font-semibold mb-1">Set up household</h1>
            <p className="text-sm text-text-tertiary">
              Connect with your roommate to split expenses
            </p>
          </div>

          {!householdOption ? (
            <div className="space-y-3">
              <AnimatedButton
                variant="primary"
                fullWidth
                size="lg"
                onClick={() => setHouseholdOption('create')}
                icon={<Home size={18} />}
              >
                Create a household
              </AnimatedButton>

              <AnimatedButton
                variant="secondary"
                fullWidth
                size="lg"
                onClick={() => setHouseholdOption('join')}
                icon={<Users size={18} />}
              >
                Join with invite code
              </AnimatedButton>

              <button
                onClick={skipHousehold}
                className="w-full text-center text-text-tertiary text-sm py-3 hover:text-text-primary transition-colors"
              >
                Skip for now
              </button>
            </div>
          ) : householdOption === 'create' ? (
            <div className="space-y-4">
              <Input
                label="Household name"
                value={householdName}
                onChange={(e) => setHouseholdName(e.target.value)}
                placeholder="e.g., Apt 42, The Pad"
              />

              {error && (
                <div className="p-3 rounded-lg bg-danger/10 border border-danger/20">
                  <p className="text-sm text-danger">{error}</p>
                </div>
              )}

              <div className="flex gap-3">
                <AnimatedButton
                  variant="ghost"
                  onClick={() => setHouseholdOption(null)}
                  icon={<ChevronLeft size={18} />}
                >
                  Back
                </AnimatedButton>
                <AnimatedButton
                  variant="primary"
                  onClick={handleHouseholdSetup}
                  loading={isLoading}
                  disabled={!householdName}
                  className="flex-1"
                >
                  Create
                </AnimatedButton>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <Input
                label="Invite code"
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
                placeholder="e.g., ABC123"
                className="uppercase"
              />

              {error && (
                <div className="p-3 rounded-lg bg-danger/10 border border-danger/20">
                  <p className="text-sm text-danger">{error}</p>
                </div>
              )}

              <div className="flex gap-3">
                <AnimatedButton
                  variant="ghost"
                  onClick={() => setHouseholdOption(null)}
                  icon={<ChevronLeft size={18} />}
                >
                  Back
                </AnimatedButton>
                <AnimatedButton
                  variant="primary"
                  onClick={handleHouseholdSetup}
                  loading={isLoading}
                  disabled={!inviteCode}
                  className="flex-1"
                >
                  Join
                </AnimatedButton>
              </div>
            </div>
          )}
        </GlassCard>
      </motion.div>
    </div>
  );
}
