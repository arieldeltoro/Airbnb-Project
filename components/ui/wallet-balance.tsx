import { cn } from "@/lib/utils";

interface WalletBalanceProps {
  balance: string;
  currency?: string;
  className?: string;
}

/**
 * Wallet Balance Display Component
 * Shows the current wallet balance with proper formatting
 * TODO: Add currency conversion support for international users
 */
export function WalletBalance({ 
  balance, 
  currency = "$", 
  className 
}: WalletBalanceProps) {
  return (
    <div className={cn("text-center", className)}>
      {/* Balance label */}
      <p className="text-sm text-gray-600 mb-1">
        Your Balance
      </p>
      
      {/* Main balance display */}
      <h2 className="text-4xl font-bold text-gray-900 mb-4">
        {currency}{balance}
      </h2>
      
      {/* FIXME: Add loading state for when balance is being fetched */}
      {/* TODO: Consider adding balance trend indicator (up/down arrow) */}
    </div>
  );
}