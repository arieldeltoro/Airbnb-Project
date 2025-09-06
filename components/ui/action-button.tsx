import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";

interface ActionButtonProps {
  variant?: "primary" | "secondary";
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

/**
 * Action Button Component
 * Reusable button component for wallet actions like "Add Funds" and "Group"
 * Follows Airbnb's design system with proper spacing and typography
 */
export function ActionButton({ 
  variant = "primary", 
  title, 
  subtitle, 
  icon,
  onClick,
  className 
}: ActionButtonProps) {
  const baseStyles = "flex flex-col items-start p-4 rounded-xl border-2 transition-all duration-200 hover:shadow-md cursor-pointer group";
  
  const variantStyles = {
    primary: "bg-white border-[#FF5A5F] hover:bg-red-50",
    secondary: "bg-white border-gray-200 hover:bg-gray-50"
  };

  const iconStyles = {
    primary: "w-6 h-6 p-1 bg-[#FF5A5F] text-white rounded-full mb-2",
    secondary: "w-6 h-6 p-1 bg-gray-100 text-gray-600 rounded-full mb-2"
  };

  return (
    <div 
      className={cn(baseStyles, variantStyles[variant], className)}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick?.()}
    >
      {/* Icon with proper accessibility */}
      <div className={iconStyles[variant]} aria-hidden="true">
        {icon || <Plus className="w-4 h-4" />}
      </div>
      
      {/* Text content with proper hierarchy */}
      <div className="flex flex-col gap-0.5">
        <h3 className="font-medium text-gray-900 group-hover:text-gray-700">
          {title}
        </h3>
        <p className="text-sm text-gray-600 group-hover:text-gray-500">
          {subtitle}
        </p>
      </div>
      
      {/* TODO: Add arrow icon for better visual hierarchy */}
      <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
        →
      </div>
    </div>
  );
}