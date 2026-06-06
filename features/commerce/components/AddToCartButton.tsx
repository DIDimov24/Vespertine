'use client';

import { useState } from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import { addToCart } from '../actions';
import { useCart } from '../hooks/use-cart';
import { formatPrice } from '../lib/pricing';
import { useAuthModal } from '@/features/auth';
import { cn } from '@/shared/lib/utils';

export function AddToCartButton({ bookId, price, className }: { bookId: string; price: number; className?: string }) {
  const { setCount, bump } = useCart();
  const { open: openAuthModal } = useAuthModal();
  const [state, setState] = useState<'idle' | 'pending' | 'added'>('idle');

  async function onClick() {
    setState('pending');
    bump(1); // optimistic
    const res = await addToCart(bookId);
    if ('error' in res) {
      bump(-1);
      setState('idle');
      openAuthModal();
      return;
    }
    setCount(res.count);
    setState('added');
    setTimeout(() => setState('idle'), 1500);
  }

  return (
    <button
      onClick={onClick}
      disabled={state === 'pending'}
      className={cn(
        'inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium',
        'bg-(--color-primary) text-(--color-primary-foreground)',
        'hover:opacity-90 transition-opacity disabled:opacity-60',
        className,
      )}
    >
      {state === 'added' ? <Check size={16} /> : <ShoppingCart size={16} />}
      {state === 'added' ? 'Added' : `Add to cart · ${formatPrice(price)}`}
    </button>
  );
}
