// components/auth/forgot-password-form.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useAuth } from './auth-provider';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';

export function ForgotPasswordForm() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const { forgotPassword, error, clearError } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (error) clearError();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await forgotPassword(email);
      setIsSuccess(true);
    } catch (err) {
      // Error manejado por el context
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="h-6 w-6 text-green-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">Email Enviado</CardTitle>
          <CardDescription className="text-gray-600">
            Revisa tu bandeja de entrada
          </CardDescription>
        </CardHeader>

        <CardContent className="text-center">
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Hemos enviado un enlace de recuperación a{' '}
              <span className="font-medium text-gray-900">{email}</span>
            </p>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
              <p className="text-blue-800 mb-2">
                <strong>📧 Simulación de Email:</strong>
              </p>
              <p className="text-blue-700">
                En un sistema real, recibirías un email con un enlace para restablecer tu contraseña.
                Por ahora, puedes usar el enlace de prueba abajo.
              </p>
            </div>

            <Button asChild className="w-full bg-[#FF5A5F] hover:bg-[#FF787D]">
              <Link href="/auth/reset-password?token=demo-token&email=demo@airbnb.com">
                🔗 Ir a Restablecer Contraseña (Demo)
              </Link>
            </Button>
          </div>
        </CardContent>

        <CardFooter className="text-center">
          <Link
            href="/auth/login"
            className="text-sm text-[#FF5A5F] hover:text-[#FF787D] hover:underline inline-flex items-center"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Volver al login
          </Link>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold text-gray-900">Recuperar Contraseña</CardTitle>
        <CardDescription className="text-gray-600">
          Ingresa tu email para recibir un enlace de recuperación
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={handleChange}
                className="pl-10"
                required
              />
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm">
            <p className="text-yellow-800 mb-1">
              <strong>💡 Para pruebas:</strong>
            </p>
            <p className="text-yellow-700">
              Usa <code className="bg-yellow-100 px-1 rounded">demo@airbnb.com</code> o cualquier email válido.
              El sistema simulará el envío del email de recuperación.
            </p>
          </div>

          <Button
            type="submit"
            className="w-full bg-[#FF5A5F] hover:bg-[#FF787D]"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Enviando...' : 'Enviar Enlace de Recuperación'}
          </Button>
        </form>
      </CardContent>

      <CardFooter className="text-center">
        <Link
          href="/auth/login"
          className="text-sm text-[#FF5A5F] hover:text-[#FF787D] hover:underline inline-flex items-center"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Volver al login
        </Link>
      </CardFooter>
    </Card>
  );
}
