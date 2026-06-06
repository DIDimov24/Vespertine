import { redirect } from 'next/navigation';
import { createServerClient } from '@/shared/lib/supabase/server';
import { getCart } from '@/features/commerce/lib/cart-db';
import { CheckoutForm, cartTotal, formatPrice } from '@/features/commerce';

export default async function CheckoutPage() {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/');

  const items = await getCart();
  if (items.length === 0) redirect('/cart');
  const total = cartTotal(items);

  return (
    <div className="flex min-h-screen flex-col" style={{ background: 'var(--color-background)' }}>
      <div className="px-8 pb-6 pt-28 md:px-16">
        <h1 className="font-serif text-5xl font-medium tracking-tight text-(--color-foreground)">Checkout</h1>
      </div>
      <div className="flex-1 px-8 pb-24 md:px-16 grid gap-12 lg:grid-cols-[1fr_auto]">
        <CheckoutForm total={total} />
        <aside className="lg:w-72 rounded-2xl border border-border/60 p-5 h-fit">
          <h2 className="font-serif text-lg text-(--color-foreground) mb-3">Order summary</h2>
          <ul className="flex flex-col gap-2 mb-4">
            {items.map(({ book, quantity }) => (
              <li key={book.id} className="flex justify-between text-sm">
                <span className="truncate pr-2 text-muted-foreground">{book.volumeInfo.title} ×{quantity}</span>
                <span className="text-(--color-foreground)">{formatPrice(book.price * quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between border-t border-border pt-3 font-semibold text-(--color-foreground)">
            <span>Total</span><span>{formatPrice(total)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
