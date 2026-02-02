'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { AppShell } from '@/components/layout';
import { XPDisplay, AchievementGrid } from '@/components/gamification';
import { GlassCard, AnimatedButton, Input, Settings, LogOut, Users, ChevronRight, Avatar } from '@/components/ui';
import { useStore } from '@/store';
import { createClient } from '@/lib/supabase/client';

export default function ProfilePage() {
  const router = useRouter();
  const { user, setUser, household, soundEnabled, setSoundEnabled, reset } = useStore();

  const [name, setName] = useState(user?.name || '');
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    if (!user) return;

    setIsLoading(true);
    const supabase = createClient();

    try {
      const { data, error } = await supabase
        .from('profiles')
        .update({ name })
        .eq('id', user.id)
        .select()
        .single();

      if (error) throw error;

      if (data) {
        setUser(data);
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    reset();
    router.push('/');
    router.refresh();
  };

  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-5 pb-6"
      >
        {/* Profile Header */}
        <GlassCard variant="accent" padding="lg">
          <div className="flex items-center gap-4">
            <Avatar name={isEditing ? name : user?.name} size="xl" />

            <div className="flex-1">
              {isEditing ? (
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              ) : (
                <>
                  <h2 className="text-lg font-semibold">{user?.name || 'User'}</h2>
                  <p className="text-sm text-text-tertiary">{user?.email}</p>
                </>
              )}
            </div>

            {!isEditing ? (
              <AnimatedButton
                variant="ghost"
                size="sm"
                onClick={() => setIsEditing(true)}
              >
                Edit
              </AnimatedButton>
            ) : (
              <div className="flex gap-2">
                <AnimatedButton
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setIsEditing(false);
                    setName(user?.name || '');
                  }}
                >
                  Cancel
                </AnimatedButton>
                <AnimatedButton
                  variant="primary"
                  size="sm"
                  loading={isLoading}
                  onClick={handleSave}
                >
                  Save
                </AnimatedButton>
              </div>
            )}
          </div>
        </GlassCard>

        {/* XP Display */}
        <XPDisplay />

        {/* Achievements */}
        <AchievementGrid />

        {/* Household Info */}
        {household && (
          <GlassCard variant="default" padding="md">
            <div className="flex items-center gap-3">
              <div className="icon-container icon-container-md bg-accent/10 rounded-xl">
                <Users size={18} className="text-accent" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">{household.name}</p>
                <p className="text-xs text-text-tertiary mt-0.5">
                  Invite code: <code className="bg-bg-tertiary px-1.5 py-0.5 rounded text-accent">{household.invite_code}</code>
                </p>
              </div>
              <ChevronRight size={18} className="text-text-tertiary" />
            </div>
          </GlassCard>
        )}

        {/* Settings */}
        <GlassCard variant="default" padding="none">
          <div className="px-4 py-3 border-b border-[var(--glass-border)]">
            <div className="flex items-center gap-3">
              <Settings size={16} className="text-text-tertiary" />
              <span className="text-sm font-medium">Settings</span>
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Sound Effects</p>
                <p className="text-xs text-text-tertiary">Play sounds for actions</p>
              </div>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`w-11 h-6 rounded-full p-0.5 transition-colors ${
                  soundEnabled ? 'bg-accent' : 'bg-bg-tertiary'
                }`}
              >
                <motion.div
                  animate={{ x: soundEnabled ? 20 : 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className="w-5 h-5 rounded-full bg-white shadow-sm"
                />
              </motion.button>
            </div>
          </div>
        </GlassCard>

        {/* Logout */}
        <AnimatedButton
          variant="danger"
          fullWidth
          onClick={handleLogout}
          icon={<LogOut size={18} />}
        >
          Log Out
        </AnimatedButton>
      </motion.div>
    </AppShell>
  );
}
