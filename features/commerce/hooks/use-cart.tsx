'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { createClient } from '@/shared/lib/supabase/client';

type CartContextValue = {
  count: number;
  setCount: (n: number) => void;
  bump: (n: number) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(0);
  const supabase = createClient();

  async function refresh() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setCount(0); return; }
    const { data } = await supabase
      .from('cart_items').select('quantity').eq('user_id', user.id);
    setCount((data ?? []).reduce((acc, r) => acc + (r.quantity ?? 0), 0));
  }

  useEffect(() => {
    // Hydrate the count on mount; refresh() updates state asynchronously.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refresh();
    const { data: { subscription } } =
      supabase.auth.onAuthStateChange(() => refresh());
    return () => subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value: CartContextValue = {
    count,
    setCount,
    bump: (n: number) => setCount(c => Math.max(0, c + n)),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
