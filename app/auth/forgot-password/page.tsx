// app/auth/forgot-password/page.tsx
import { AuthGuard } from '@/components/auth/auth-guard';
import { ForgotPasswordForm } from '@/components/auth/forgot-password-form';

export default function ForgotPasswordPage() {
  return (
    <AuthGuard requireAuth={false}>
      <ForgotPasswordForm />
    </AuthGuard>
  );
}
