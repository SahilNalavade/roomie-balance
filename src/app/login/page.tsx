import { AuthForm } from '@/components/auth';

export default function LoginPage() {
  return (
    <div className="min-h-screen ambient-bg flex items-center justify-center p-6">
      <AuthForm mode="login" />
    </div>
  );
}
