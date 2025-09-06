"use client";

import * as React from "react";
import { X, Clock, Zap } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const topBarVariants = cva(
  "relative w-full px-4 py-3 text-center transition-all duration-300 ease-in-out",
  {
    variants: {
      variant: {
        urgent: "bg-gradient-to-r from-red-500 to-red-600 text-white",
        limited: "bg-gradient-to-r from-orange-500 to-orange-600 text-white",
        flash: "bg-gradient-to-r from-purple-500 to-purple-600 text-white",
        special: "bg-gradient-to-r from-blue-500 to-blue-600 text-white",
      },
      animation: {
        none: "",
        pulse: "animate-pulse",
        bounce: "animate-bounce",
        flash: "animate-ping",
      },
    },
    defaultVariants: {
      variant: "urgent",
      animation: "none",
    },
  }
);

export interface OfferTopBarProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof topBarVariants> {
  /** Texto principal de la oferta */
  offerText: string;
  /** Porcentaje de descuento */
  discountPercentage?: number;
  /** Cantidad límite de personas/productos */
  limitQuantity?: number;
  /** Tiempo restante en segundos */
  timeLeft?: number;
  /** Texto del botón de acción */
  actionText?: string;
  /** Función llamada al hacer clic en el botón de acción */
  onActionClick?: () => void;
  /** Función llamada al cerrar el TopBar */
  onClose?: () => void;
  /** Si se puede cerrar el TopBar */
  closeable?: boolean;
  /** Si se muestra el ícono de urgencia */
  showUrgencyIcon?: boolean;
}

const OfferTopBar = React.forwardRef<HTMLDivElement, OfferTopBarProps>(
  (
    {
      className,
      variant,
      animation,
      offerText,
      discountPercentage,
      limitQuantity,
      timeLeft,
      actionText = "¡Aprovecha ahora!",
      onActionClick,
      onClose,
      closeable = true,
      showUrgencyIcon = true,
      ...props
    },
    ref
  ) => {
    const [isVisible, setIsVisible] = React.useState(true);
    const [remainingTime, setRemainingTime] = React.useState(timeLeft || 0);

    // Countdown timer
    React.useEffect(() => {
      if (remainingTime > 0) {
        const timer = setInterval(() => {
          setRemainingTime((prev) => {
            if (prev <= 1) {
              clearInterval(timer);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);

        return () => clearInterval(timer);
      }
    }, [remainingTime]);

    // Format time display
    const formatTime = (seconds: number) => {
      const hours = Math.floor(seconds / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      const secs = seconds % 60;
      
      if (hours > 0) {
        return `${hours}h ${minutes}m ${secs}s`;
      } else if (minutes > 0) {
        return `${minutes}m ${secs}s`;
      } else {
        return `${secs}s`;
      }
    };

    const handleClose = () => {
      setIsVisible(false);
      onClose?.();
    };

    if (!isVisible) {
      return null;
    }

    return (
      <div
        ref={ref}
        className={cn(topBarVariants({ variant, animation, className }))}
        {...props}
      >
        <div className="flex items-center justify-center gap-3 text-sm font-medium sm:text-base">
          {/* Urgency Icon */}
          {showUrgencyIcon && (
            <div className="flex-shrink-0">
              {variant === "flash" ? (
                <Zap className="h-4 w-4 fill-current" />
              ) : (
                <Clock className="h-4 w-4" />
              )}
            </div>
          )}

          {/* Main offer text */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="font-bold">
              {discountPercentage && `¡${discountPercentage}% OFF!`}
            </span>
            <span>{offerText}</span>
            
            {/* Limit quantity badge */}
            {limitQuantity && (
              <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30">
                Solo {limitQuantity} disponibles
              </Badge>
            )}

            {/* Countdown timer */}
            {remainingTime > 0 && (
              <Badge variant="destructive" className="bg-white/20 text-white hover:bg-white/30">
                ⏰ {formatTime(remainingTime)}
              </Badge>
            )}
          </div>

          {/* Action button */}
          {onActionClick && (
            <Button
              onClick={onActionClick}
              variant="secondary"
              size="sm"
              className="ml-2 bg-white text-gray-900 hover:bg-gray-100"
            >
              {actionText}
            </Button>
          )}
        </div>

        {/* Close button */}
        {closeable && (
          <Button
            onClick={handleClose}
            variant="ghost"
            size="sm"
            className="absolute right-2 top-1/2 h-6 w-6 -translate-y-1/2 p-0 text-white hover:bg-white/20"
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Cerrar oferta</span>
          </Button>
        )}
      </div>
    );
  }
);

OfferTopBar.displayName = "OfferTopBar";

export { OfferTopBar, topBarVariants };
