import { useQuery } from "@tanstack/react-query";

interface CartData {
  items: unknown[];
}

interface CartCountBadgeProps {
  small?: boolean;
  maxCount?: number;
}

function CartCountBadge({ small = false, maxCount = 99 }: CartCountBadgeProps) {
  const { data, isLoading } = useQuery<CartData>({ 
    queryKey: ["cart"],
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
  });

  const count = data?.items?.length ?? 2;
  const displayCount = count > maxCount ? `${maxCount}+` : count;

  // Don't show badge if no items or still loading
  if (count === 0 || isLoading) return null;

  return (
    <span
      aria-live="polite"
      aria-label={`${count} items in cart`}
      className={`absolute -top-2 -right-2 rounded-full bg-red-600 text-white text-xs font-bold flex items-center justify-center shadow-md ${
        small ? "w-4 h-4 text-[10px]" : "w-5 h-5"
      }`}
    >
      {displayCount}
    </span>
  );
}

export default CartCountBadge;