// app/dashboard/page.tsx
'use client';

import { AuthGuard } from '@/components/auth/auth-guard';
import { useAuth } from '@/components/auth/auth-provider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ActionButton } from '@/components/ui/action-button';
import { 
  CreditCard, 
  Users, 
  TrendingUp, 
  Shield, 
  Plus,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();

  const mockTransactions = [
    {
      id: '1',
      type: 'deposit',
      amount: 500,
      description: 'Depósito inicial',
      date: '2024-01-15',
      status: 'completed'
    },
    {
      id: '2',
      type: 'payment',
      amount: -120,
      description: 'Pago - Casa en Barcelona',
      date: '2024-01-14',
      status: 'completed'
    },
    {
      id: '3',
      type: 'deposit',
      amount: 1219,
      description: 'Transferencia bancaria',
      date: '2024-01-10',
      status: 'completed'
    }
  ];

  return (
    <AuthGuard requireAuth={true}>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              ¡Bienvenido, {user?.name}! 👋
            </h1>
            <p className="text-gray-600 mt-2">
              Gestiona tu billetera y planifica tus próximos viajes
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant={user?.isVerified ? 'default' : 'secondary'}>
              {user?.isVerified ? '✓ Verificado' : 'Pendiente verificación'}
            </Badge>
            <Badge variant="outline">
              {user?.role === 'admin' ? 'Administrador' : 'Usuario'}
            </Badge>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Saldo Total</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                ${user?.walletBalance?.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                +2.5% desde el mes pasado
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Grupos Activos</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">
                2 viajes planificados
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Ahorro Total</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">$245</div>
              <p className="text-xs text-muted-foreground">
                En descuentos aplicados
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Acciones Rápidas</CardTitle>
              <CardDescription>
                Gestiona tu billetera fácilmente
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <ActionButton
                  variant="primary"
                  title="Añadir Fondos"
                  subtitle="Depositar dinero"
                  icon={<Plus className="w-4 h-4" />}
                  onClick={() => console.log('Añadir fondos')}
                />
                <ActionButton
                  variant="secondary"
                  title="Crear Grupo"
                  subtitle="Viaje compartido"
                  icon={<Users className="w-4 h-4" />}
                  onClick={() => console.log('Crear grupo')}
                />
              </div>
            </CardContent>
          </Card>

          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <CardTitle>Transacciones Recientes</CardTitle>
              <CardDescription>
                Últimos movimientos en tu cuenta
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockTransactions.map((transaction) => (
                  <div 
                    key={transaction.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-gray-50"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-full ${
                        transaction.type === 'deposit' 
                          ? 'bg-green-100 text-green-600' 
                          : 'bg-red-100 text-red-600'
                      }`}>
                        {transaction.type === 'deposit' 
                          ? <ArrowDownRight className="h-4 w-4" />
                          : <ArrowUpRight className="h-4 w-4" />
                        }
                      </div>
                      <div>
                        <p className="font-medium text-sm">
                          {transaction.description}
                        </p>
                        <p className="text-xs text-gray-500">
                          {transaction.date}
                        </p>
                      </div>
                    </div>
                    <div className={`font-medium ${
                      transaction.type === 'deposit' 
                        ? 'text-green-600' 
                        : 'text-red-600'
                    }`}>
                      {transaction.type === 'deposit' ? '+' : ''}${Math.abs(transaction.amount)}
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                Ver todas las transacciones
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Security Notice */}
        {!user?.isVerified && (
          <Card className="border-yellow-200 bg-yellow-50">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-yellow-600" />
                <CardTitle className="text-yellow-800">Verifica tu cuenta</CardTitle>
              </div>
              <CardDescription className="text-yellow-700">
                Para aumentar tus límites y acceder a todas las funcionalidades, 
                completa la verificación de tu identidad.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="bg-yellow-600 hover:bg-yellow-700">
                Verificar ahora
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </AuthGuard>
  );
}
