import './globals.css';
import type { Metadata } from 'next';
import { DM_Sans } from 'next/font/google';
import { AuthProvider } from '@/components/auth/auth-provider';

// TODO: Consider adding more font weights (300, 500, 700) for better typography hierarchy
const dmSans = DM_Sans({ 
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Airbnb Wallet - Save Now, Pay Later',
  description: 'Introducing the new Airbnb Wallet. Add funds, create groups, and save now while paying later for your dream trips.',
  keywords: 'airbnb, wallet, travel, save, pay later, accommodations',
  // TODO: Add Open Graph and Twitter meta tags for better social sharing
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={dmSans.className}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}