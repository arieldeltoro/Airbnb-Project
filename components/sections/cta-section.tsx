interface CtaSectionProps {
  onCreateWallet?: () => void;
  onDownloadApp?: () => void;
}

/**
 * Call-to-Action Section Component  
 * Final promotional section encouraging users to sign up
 * Simple and direct approach following minimalist design principles
 */
export function CtaSection({ onCreateWallet, onDownloadApp }: CtaSectionProps = {}) {
  return (
    <section className="py-20 bg-primary-100">
      <div className="container mx-auto px-6 text-center">
        {/* Main CTA content */}
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
            Ready to revolutionize your travel payments?
          </h2>
          
          <p className="text-xl text-text-200 leading-relaxed">
            Join millions of travelers who trust Airbnb Wallet for their adventures. 
            Start saving now and pay later for your next unforgettable trip.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={onCreateWallet}
              className="bg-[#FF5A5F] text-white px-10 py-4 rounded-xl font-medium text-lg hover:bg-[#FF787D] transition-colors shadow-lg"
            >
              Create Your Wallet
            </button>
            
            <button 
              onClick={onDownloadApp}
              className="text-white border-2 border-white px-10 py-4 rounded-xl font-medium text-lg hover:bg-white hover:text-primary-100 transition-colors"
            >
              Download App
            </button>
          </div>

          {/* Trust indicators */}
          <div className="pt-8 border-t border-primary-200">
            <p className="text-text-200 mb-4">
              Trusted by travelers worldwide
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-md mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">10M+</div>
                <div className="text-sm text-text-200">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">$2B+</div>
                <div className="text-sm text-text-200">Processed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">190+</div>
                <div className="text-sm text-text-200">Countries</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FIXME: Add proper loading states for CTA buttons */}
      {/* TODO: Add form validation for email signup */}
    </section>
  );
}