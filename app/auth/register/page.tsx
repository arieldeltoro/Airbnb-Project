// app/auth/register/page.tsx
import { AuthGuard } from '@/components/auth/auth-guard';
import { RegisterForm } from '@/components/auth/register-form';

export default function RegisterPage() {
  return (
    <AuthGuard requireAuth={false}>
      <RegisterForm />
    </AuthGuard>
  );
}
