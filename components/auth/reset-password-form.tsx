// components/auth/reset-password-form.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Eye, EyeOff, Lock, CheckCircle, AlertCircle } from 'lucide-react';

export function ResetPasswordForm() {
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const [tokenValid, setTokenValid] = useState(true);
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const email = searchParams.get('email');

  useEffect(() => {
    // Validar token (simulado)
    if (!token || !email) {
      setTokenValid(false);
    }
  }, [token, email]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    // Validaciones
    if (formData.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      setIsSubmitting(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden');
      setIsSubmitting(false);
      return;
    }

    try {
      // Simular API call para reset password
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simular éxito
      console.log(`🔐 Contraseña actualizada para: ${email}`);
      setIsSuccess(true);
    } catch (err) {
      setError('Error al actualizar la contraseña. Intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Token inválido
  if (!tokenValid) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
            <AlertCircle className="h-6 w-6 text-red-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">Enlace Inválido</CardTitle>
          <CardDescription className="text-gray-600">
            Este enlace de recuperación no es válido o ha expirado
          </CardDescription>
        </CardHeader>

        <CardContent className="text-center">
          <p className="text-sm text-gray-600 mb-4">
            Por favor, solicita un nuevo enlace de recuperación de contraseña.
          </p>
          
          <Button asChild className="w-full bg-[#FF5A5F] hover:bg-[#FF787D]">
            <Link href="/auth/forgot-password">
              Solicitar Nuevo Enlace
            </Link>
          </Button>
        </CardContent>

        <CardFooter className="text-center">
          <Link
            href="/auth/login"
            className="text-sm text-[#FF5A5F] hover:text-[#FF787D] hover:underline"
          >
            Volver al login
          </Link>
        </CardFooter>
      </Card>
    );
  }

  // Éxito
  if (isSuccess) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="h-6 w-6 text-green-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">¡Contraseña Actualizada!</CardTitle>
          <CardDescription className="text-gray-600">
            Tu contraseña ha sido cambiada exitosamente
          </CardDescription>
        </CardHeader>

        <CardContent className="text-center">
          <p className="text-sm text-gray-600 mb-4">
            Ahora puedes iniciar sesión con tu nueva contraseña.
          </p>
          
          <Button 
            onClick={() => router.push('/auth/login')}
            className="w-full bg-[#FF5A5F] hover:bg-[#FF787D]"
          >
            Ir al Login
          </Button>
        </CardContent>
      </Card>
    );
  }

  // Formulario de reset
  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold text-gray-900">Nueva Contraseña</CardTitle>
        <CardDescription className="text-gray-600">
          Ingresa tu nueva contraseña para {email}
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
            <Label htmlFor="password">Nueva contraseña</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Mínimo 6 caracteres"
                value={formData.password}
                onChange={handleChange}
                className="pl-10 pr-10"
                required
                minLength={6}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirmar nueva contraseña</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Confirma tu nueva contraseña"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="pl-10 pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm">
            <p className="text-blue-800 mb-1">
              <strong>🔐 Requisitos de contraseña:</strong>
            </p>
            <ul className="text-blue-700 space-y-1">
              <li>• Mínimo 6 caracteres</li>
              <li>• Las contraseñas deben coincidir</li>
            </ul>
          </div>

          <Button
            type="submit"
            className="w-full bg-[#FF5A5F] hover:bg-[#FF787D]"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Actualizando...' : 'Actualizar Contraseña'}
          </Button>
        </form>
      </CardContent>

      <CardFooter className="text-center">
        <Link
          href="/auth/login"
          className="text-sm text-[#FF5A5F] hover:text-[#FF787D] hover:underline"
        >
          Volver al login
        </Link>
      </CardFooter>
    </Card>
  );
}
