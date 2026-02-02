import { AuthForm } from '@/components/auth';

export default function SignupPage() {
  return (
    <div className="min-h-screen ambient-bg flex items-center justify-center p-6">
      <AuthForm mode="signup" />
    </div>
  );
}
