import { createServerClient } from '@/shared/lib/supabase/server';
import { fetchBook } from '@/features/books/lib/books-db';
import type { CartItem } from '../types';

export async function getCart(): Promise<CartItem[]> {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  const { data: rows } = await supabase
    .from('cart_items')
    .select('book_id, quantity')
    .eq('user_id', user.id)
    .order('created_at', { ascending: true });

  if (!rows) return [];

  const items = await Promise.all(
    rows.map(async r => {
      const book = await fetchBook(r.book_id);
      return book ? { bookId: r.book_id, quantity: r.quantity, book } : null;
    }),
  );
  return items.filter((i): i is CartItem => i !== null);
}

export async function getCartCount(): Promise<number> {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return 0;
  const { data } = await supabase
    .from('cart_items')
    .select('quantity')
    .eq('user_id', user.id);
  return (data ?? []).reduce((acc, r) => acc + (r.quantity ?? 0), 0);
}
