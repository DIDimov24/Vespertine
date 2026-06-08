import { redirect } from 'next/navigation';
import { createServerClient } from '@/shared/lib/supabase/server';
import { fetchOrders } from '@/features/commerce/lib/orders-db';
import { OrderList } from '@/features/commerce';

export default async function OrdersPage() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/');

  const orders = await fetchOrders();

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{ background: 'var(--color-background)' }}
    >
      <div className="px-8 pb-6 pt-28 md:px-16">
        <h1 className="font-serif text-5xl font-medium tracking-tight text-(--color-foreground)">
          Payment History
        </h1>
      </div>
      <div className="flex-1 px-8 pb-24 md:px-16 max-w-2xl">
        <OrderList orders={orders} />
      </div>
    </div>
  );
}
