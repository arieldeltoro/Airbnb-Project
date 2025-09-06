// app/auth/reset-password/page.tsx
import { AuthGuard } from '@/components/auth/auth-guard';
import { ResetPasswordForm } from '@/components/auth/reset-password-form';

export default function ResetPasswordPage() {
  return (
    <AuthGuard requireAuth={false}>
      <ResetPasswordForm />
    </AuthGuard>
  );
}
