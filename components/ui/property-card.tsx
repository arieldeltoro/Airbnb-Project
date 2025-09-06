import { cn } from "@/lib/utils";
import { Users } from "lucide-react";

interface PropertyCardProps {
  price: string;
  title: string;
  imageUrl?: string;
  groupSize?: number;
  className?: string;
}

/**
 * Property Card Component for Save Now, Pay Later feature
 * Displays property information with pricing and group details
 * Inspired by the reference image's property card design
 */
export function PropertyCard({ 
  price, 
  title, 
  imageUrl = "https://images.pexels.com/photos/1428348/pexels-photo-1428348.jpeg?auto=compress&cs=tinysrgb&w=400",
  groupSize = 3,
  className 
}: PropertyCardProps) {
  return (
    <div className={cn(
      "relative rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-primary-200 to-accent-100",
      "hover:scale-105 transition-transform duration-300 cursor-pointer",
      className
    )}>
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-80"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />
      
      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      
      {/* Content */}
      <div className="relative p-6 h-48 flex flex-col justify-between">
        {/* Price display */}
        <div className="self-start">
          <span className="text-3xl font-bold text-white">
            ${price}
          </span>
        </div>
        
        {/* Bottom content */}
        <div className="space-y-3">
          {/* Property title */}
          <h3 className="text-white font-medium text-lg leading-tight">
            {title}
          </h3>
          
          {/* Group indicators and invite button */}
          <div className="flex items-center justify-between">
            {/* Group avatars placeholder */}
            <div className="flex items-center space-x-1">
              {Array.from({ length: groupSize }).map((_, i) => (
                <div 
                  key={i}
                  className="w-8 h-8 rounded-full bg-white/30 border-2 border-white flex items-center justify-center"
                >
                  <Users className="w-4 h-4 text-white" />
                </div>
              ))}
              
              {/* Plus icon for adding more people */}
              <div className="w-8 h-8 rounded-full bg-[#FF5A5F] border-2 border-white flex items-center justify-center ml-1">
                <span className="text-white text-sm font-bold">+</span>
              </div>
            </div>
            
            {/* Invite button */}
            <button className="text-white text-sm font-medium hover:underline">
              Invite
            </button>
          </div>
        </div>
      </div>
      
      {/* TODO: Add favorite/bookmark functionality */}
      {/* FIXME: Add proper loading states for image */}
    </div>
  );
}