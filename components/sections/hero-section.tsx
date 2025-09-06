import { AirbnbLogo } from "@/components/ui/airbnb-logo";
import { WalletBalance } from "@/components/ui/wallet-balance";
import { ActionButton } from "@/components/ui/action-button";
import { PropertyCard } from "@/components/ui/property-card";
import { Plus, Users } from "lucide-react";

interface HeroSectionProps {
  onGetStarted?: () => void;
  onLearnMore?: () => void;
}

/**
 * Hero Section Component
 * Main promotional section introducing the Airbnb Wallet
 * Layout inspired by the reference image with phone mockup concept
 */
export function HeroSection({ onGetStarted, onLearnMore }: HeroSectionProps = {}) {
  // TODO: Move these to a constants file or fetch from API
  const walletData = {
    balance: "1599",
    featuredProperty: {
      price: "580",
      title: "american house"
    }
  };

  return (
    <section className="min-h-screen bg-custom-100 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 text-8xl font-bold text-gray-400 select-none">
          airbnb
        </div>
      </div>
      
      <div className="container mx-auto px-6 py-12">
        {/* Header with logo */}
        <header className="flex justify-between items-center mb-16">
          <AirbnbLogo size="lg" />
          
          {/* TODO: Add navigation menu for desktop */}
          <nav className="hidden md:flex space-x-8">
            <a href="#features" className="text-primary-100 hover:text-primary-200 transition-colors">
              Features
            </a>
            <a href="#about" className="text-primary-100 hover:text-primary-200 transition-colors">
              About
            </a>
          </nav>
        </header>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column - Text content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-gray-900">Introducing the</span>
                <br />
                <span className="text-primary-100">Airbnb Wallet</span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                Save now, pay later for your dream trips. Add funds, create groups, 
                and manage your travel budget seamlessly.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onGetStarted}
                className="bg-[#FF5A5F] text-white px-8 py-4 rounded-xl font-medium hover:bg-[#FF787D] transition-colors"
              >
                Get Started
              </button>
              <button 
                onClick={onLearnMore}
                className="border-2 border-primary-100 text-primary-100 px-8 py-4 rounded-xl font-medium hover:bg-primary-100 hover:text-white transition-colors"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Right column - Phone mockup with wallet interface */}
          <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {/* Phone frame simulation */}
            <div className="relative bg-white rounded-[2.5rem] shadow-2xl p-4 max-w-sm mx-auto">
              {/* Phone notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl"></div>
              
              {/* Screen content */}
              <div className="bg-gray-50 rounded-[2rem] p-6 pt-12 min-h-[600px]">
                {/* User avatar placeholder */}
                <div className="flex justify-center mb-8">
                  <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center">
                    <span className="text-gray-600 font-medium">A</span>
                  </div>
                </div>

                {/* Wallet balance */}
                <WalletBalance 
                  balance={walletData.balance} 
                  className="mb-8"
                />

                {/* Action buttons grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <ActionButton
                    variant="primary"
                    title="Add Funds"
                    subtitle="Save now & pay later"
                    icon={<Plus className="w-4 h-4" />}
                  />
                  <ActionButton
                    variant="secondary"
                    title="Group"
                    subtitle="For your next trip"
                    icon={<Users className="w-4 h-4" />}
                  />
                </div>

                {/* Save Now, Pay Later section */}
                <div className="space-y-4">
                  <h3 className="font-medium text-gray-900">
                    Save Now, Pay Later
                  </h3>
                  
                  <PropertyCard 
                    price={walletData.featuredProperty.price}
                    title={walletData.featuredProperty.title}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* Floating decorative elements */}
            <div className="absolute -top-10 -right-10 w-20 h-20 bg-accent-200 rounded-full opacity-50 animate-pulse-soft"></div>
            <div className="absolute -bottom-10 -left-10 w-16 h-16 bg-primary-300 rounded-full opacity-50 animate-pulse-soft" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>
      
      {/* FIXME: Add proper responsive breakpoints for mobile optimization */}
      {/* TODO: Add scroll indicator for below-the-fold content */}
    </section>
  );
}