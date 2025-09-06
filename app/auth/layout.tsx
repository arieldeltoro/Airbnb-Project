// app/auth/layout.tsx
import { AirbnbLogo } from '@/components/ui/airbnb-logo';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-custom-100 via-white to-custom-200 flex flex-col">
      {/* Header */}
      <header className="p-6">
        <div className="container mx-auto">
          <AirbnbLogo size="md" />
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-sm text-gray-500">
        <p>&copy; 2024 Airbnb Wallet. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
