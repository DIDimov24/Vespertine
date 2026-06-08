import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { createServerClient } from '@/shared/lib/supabase/server';
import { fetchOrder } from '@/features/commerce/lib/orders-db';
import { OrderDetail } from '@/features/commerce';

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/');

  const { id } = await params;
  const order = await fetchOrder(id);
  if (!order) notFound();

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{ background: 'var(--color-background)' }}
    >
      <div className="px-8 pb-6 pt-28 md:px-16">
        <Link
          href="/account/orders"
          className="text-sm text-muted-foreground hover:text-(--color-foreground)"
        >
          ← Payment history
        </Link>
        <h1 className="font-serif text-5xl font-medium tracking-tight text-(--color-foreground) mt-2">
          Order
        </h1>
      </div>
      <div className="flex-1 px-8 pb-24 md:px-16">
        <OrderDetail order={order} />
      </div>
    </div>
  );
}
