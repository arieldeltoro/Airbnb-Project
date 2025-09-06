'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from "@/components/auth/auth-provider";
import { HeroSection } from "@/components/sections/hero-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { CtaSection } from "@/components/sections/cta-section";
import { OfferTopBar } from "@/components/ui/offer-topbar";

/**
 * Home Page Component
 * Main landing page for Airbnb Wallet promotion
 * 
 * Structure:
 * - Hero Section: Main promotional content with wallet mockup
 * - Features Section: Key benefits and features
 * - CTA Section: Final call-to-action and sign up
 * 
 * Integration:
 * - Shows landing page for non-authenticated users
 * - Provides registration/login links for new users
 * - Users can manually navigate to dashboard if authenticated
 */
export default function HomePage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  const handleOfferClick = () => {
    if (isAuthenticated) {
      router.push('/dashboard');
    } else {
      router.push('/auth/register');
    }
  };

  const handleGetStarted = () => {
    if (isAuthenticated) {
      router.push('/dashboard');
    } else {
      router.push('/auth/register');
    }
  };

  const handleLearnMore = () => {
    // Scroll to features section
    const featuresSection = document.getElementById('features');
    featuresSection?.scrollIntoView({ behavior: 'smooth' });
  };

  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-custom-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FF5A5F] mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      {/* Auth Status Indicator */}
      {isAuthenticated && (
        <div className="bg-green-100 border-b border-green-200 px-6 py-2 text-center">
          <p className="text-green-800 text-sm">
            ✅ Ya tienes una sesión activa. {' '}
            <button 
              onClick={() => router.push('/dashboard')}
              className="underline hover:text-green-900 font-medium"
            >
              Ir al Dashboard
            </button>
          </p>
        </div>
      )}
      
      {/* TopBar para ofertas de última hora */}
      <OfferTopBar
        variant="urgent"
        animation="pulse"
        offerText="para las primeras 10 personas en registrarse"
        discountPercentage={40}
        limitQuantity={10}
        timeLeft={7200} // 2 horas
        actionText={isAuthenticated ? "¡Ir al Dashboard!" : "¡Registrarme ahora!"}
        onActionClick={handleOfferClick}
        showUrgencyIcon={true}
      />
      
      {/* Hero section with main promotional content */}
      <HeroSection 
        onGetStarted={handleGetStarted}
        onLearnMore={handleLearnMore}
      />
      
      {/* Features showcase */}
      <FeaturesSection />
      
      {/* Final call-to-action */}
      <CtaSection 
        onCreateWallet={handleGetStarted}
        onDownloadApp={() => console.log('Download app - funcionalidad futura')}
      />
      
      {/* TODO: Add footer component with links and legal information */}
      {/* FIXME: Add accessibility improvements (focus management, ARIA labels) */}
    </main>
  );
}