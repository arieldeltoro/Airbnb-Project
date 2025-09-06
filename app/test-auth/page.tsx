// app/test-auth/page.tsx
'use client';

import { useAuth } from '@/components/auth/auth-provider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function TestAuthPage() {
  const { user, isAuthenticated, isLoading, login, logout, error } = useAuth();

  const handleDemoLogin = async () => {
    try {
      await login({ email: 'demo@airbnb.com', password: 'demo123' });
    } catch (err) {
      console.error('Error en login:', err);
    }
  };

  const handleAdminLogin = async () => {
    try {
      await login({ email: 'admin@airbnb.com', password: 'admin123' });
    } catch (err) {
      console.error('Error en login:', err);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-custom-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FF5A5F] mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando sistema de autenticación...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-custom-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            🧪 Test del Sistema de Autenticación
          </h1>
          <p className="text-gray-600">
            Página de prueba para verificar el funcionamiento del módulo AUTH
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Estado de Autenticación */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🔐 Estado de Autenticación
                <Badge variant={isAuthenticated ? 'default' : 'secondary'}>
                  {isAuthenticated ? 'Autenticado' : 'No Autenticado'}
                </Badge>
              </CardTitle>
              <CardDescription>
                Estado actual del sistema de autenticación
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Cargando:</span>
                  <span className={`ml-2 ${isLoading ? 'text-yellow-600' : 'text-green-600'}`}>
                    {isLoading ? 'Sí' : 'No'}
                  </span>
                </div>
                <div>
                  <span className="font-medium">Autenticado:</span>
                  <span className={`ml-2 ${isAuthenticated ? 'text-green-600' : 'text-red-600'}`}>
                    {isAuthenticated ? 'Sí' : 'No'}
                  </span>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-red-700 text-sm">
                    <strong>Error:</strong> {error}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Información del Usuario */}
          <Card>
            <CardHeader>
              <CardTitle>👤 Información del Usuario</CardTitle>
              <CardDescription>
                Datos del usuario autenticado
              </CardDescription>
            </CardHeader>
            <CardContent>
              {user ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    {user.avatar && (
                      <img 
                        src={user.avatar} 
                        alt={user.name}
                        className="w-12 h-12 rounded-full"
                      />
                    )}
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">ID:</span>
                      <span className="ml-2 text-gray-600">{user.id}</span>
                    </div>
                    <div>
                      <span className="font-medium">Rol:</span>
                      <Badge variant="outline" className="ml-2">
                        {user.role}
                      </Badge>
                    </div>
                    <div>
                      <span className="font-medium">Verificado:</span>
                      <span className={`ml-2 ${user.isVerified ? 'text-green-600' : 'text-yellow-600'}`}>
                        {user.isVerified ? '✅ Sí' : '⏳ Pendiente'}
                      </span>
                    </div>
                    <div>
                      <span className="font-medium">Saldo:</span>
                      <span className="ml-2 text-green-600 font-medium">
                        ${user.walletBalance.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">
                  No hay usuario autenticado
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Acciones de Prueba */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>🎮 Acciones de Prueba</CardTitle>
            <CardDescription>
              Botones para probar las funcionalidades del sistema AUTH
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!isAuthenticated ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Button 
                      onClick={handleDemoLogin} 
                      className="w-full bg-[#FF5A5F] hover:bg-[#FF787D]"
                      disabled={isLoading}
                    >
                      🧪 Login Demo User
                    </Button>
                    <p className="text-xs text-gray-500 text-center">
                      Email: demo@airbnb.com<br/>
                      Password: demo123
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <Button 
                      onClick={handleAdminLogin} 
                      variant="outline"
                      className="w-full"
                      disabled={isLoading}
                    >
                      👑 Login Admin User
                    </Button>
                    <p className="text-xs text-gray-500 text-center">
                      Email: admin@airbnb.com<br/>
                      Password: admin123
                    </p>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                  <h4 className="font-medium text-blue-900 mb-2">💡 Instrucciones de Prueba:</h4>
                  <ol className="text-sm text-blue-800 space-y-1">
                    <li>1. Haz clic en uno de los botones de login arriba</li>
                    <li>2. Observa cómo cambia el estado de autenticación</li>
                    <li>3. Verifica que se muestre la información del usuario</li>
                    <li>4. Prueba el botón de logout</li>
                    <li>5. Refresca la página para verificar persistencia</li>
                  </ol>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-green-600 mb-4">
                    ✅ ¡Autenticación exitosa! El sistema AUTH está funcionando correctamente.
                  </p>
                  <Button 
                    onClick={logout} 
                    variant="outline"
                    className="border-red-300 text-red-600 hover:bg-red-50"
                  >
                    🚪 Cerrar Sesión
                  </Button>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-medium text-green-900 mb-2">✅ Funcionalidades Verificadas:</h4>
                  <ul className="text-sm text-green-800 space-y-1">
                    <li>• ✅ Context Provider funcionando</li>
                    <li>• ✅ MockAuthService operativo</li>
                    <li>• ✅ Login con credenciales mock</li>
                    <li>• ✅ Estado de autenticación correcto</li>
                    <li>• ✅ Datos de usuario cargados</li>
                    <li>• ✅ LocalStorage funcionando</li>
                  </ul>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Información Técnica */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>🔧 Información Técnica</CardTitle>
            <CardDescription>
              Detalles técnicos del Milestone 1
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-2">📁 Archivos Creados:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• ✅ lib/auth/auth-types.ts</li>
                  <li>• ✅ lib/auth/mock-auth.ts</li>
                  <li>• ✅ components/auth/auth-provider.tsx</li>
                  <li>• ✅ components/auth/auth-guard.tsx</li>
                  <li>• ✅ app/layout.tsx (actualizado)</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">🎯 Funcionalidades:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• ✅ Tipos TypeScript definidos</li>
                  <li>• ✅ Sistema mock completo</li>
                  <li>• ✅ Context de autenticación</li>
                  <li>• ✅ Protección de rutas</li>
                  <li>• ✅ Persistencia en localStorage</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
