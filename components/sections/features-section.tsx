import { Wallet, Users, Clock, Shield } from "lucide-react";

/**
 * Features Section Component
 * Highlights key features of the Airbnb Wallet
 * Simple grid layout with icons and descriptions
 */
export function FeaturesSection() {
  const features = [
    {
      icon: <Wallet className="w-8 h-8" />,
      title: "Digital Wallet",
      description: "Store funds securely and manage your travel budget with ease"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Group Payments",
      description: "Split costs with friends and family for group trips"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Save Now, Pay Later",
      description: "Book your dream stays and pay over time with flexible options"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Secure & Protected",
      description: "Your funds are protected with industry-leading security"
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose Airbnb Wallet?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience a new way to manage your travel expenses with features 
            designed for modern travelers.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="text-center p-6 rounded-2xl hover:bg-gray-50 transition-colors group"
            >
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-primary-300 rounded-2xl flex items-center justify-center text-primary-100 group-hover:bg-primary-100 group-hover:text-white transition-colors">
                  {feature.icon}
                </div>
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              
              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* TODO: Add animation triggers when section comes into view */}
    </section>
  );
}