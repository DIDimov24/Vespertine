'use client';

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../hooks/use-cart';

export function CartIcon() {
  const { count } = useCart();
  return (
    <Link
      href="/cart"
      aria-label={`Cart, ${count} items`}
      className="relative p-2 rounded-lg text-muted-foreground hover:text-(--color-foreground) hover:bg-muted/60 transition-colors"
    >
      <ShoppingCart size={16} />
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 rounded-full bg-(--color-primary) text-(--color-primary-foreground) text-[10px] font-semibold flex items-center justify-center">
          {count}
        </span>
      )}
    </Link>
  );
}
