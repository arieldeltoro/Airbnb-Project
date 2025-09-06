import { cn } from "@/lib/utils";

interface AirbnbLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * Airbnb Logo Component
 * Simple SVG implementation of the Airbnb logo
 * TODO: Consider adding hover effects and accessibility improvements
 */
export function AirbnbLogo({ className, size = "md" }: AirbnbLogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12", 
    lg: "w-16 h-16"
  };

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {/* FIXME: Replace with actual Airbnb SVG logo for production */}
      <div className={cn(
        "rounded-full bg-gradient-to-br from-[#FF5A5F] to-[#FF787D] flex items-center justify-center",
        sizeClasses[size]
      )}>
        <span className="text-white font-bold text-lg">
          A
        </span>
      </div>
      <span className="text-2xl font-bold text-primary-100">
        airbnb
      </span>
    </div>
  );
}