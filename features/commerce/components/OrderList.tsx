import Link from 'next/link';
import { formatPrice } from '../lib/pricing';
import type { Order } from '../types';

export function OrderList({ orders }: { orders: Order[] }) {
  if (orders.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border/60 py-20 text-center">
        <p className="font-serif text-xl text-(--color-foreground)">No orders yet</p>
        <Link href="/library" className="mt-3 inline-block text-sm font-medium text-(--color-primary) hover:underline">
          Browse the library
        </Link>
      </div>
    );
  }
  return (
    <ul className="flex flex-col gap-3">
      {orders.map(o => (
        <li key={o.id}>
          <Link href={`/account/orders/${o.id}`}
            className="flex items-center justify-between rounded-2xl border border-border/60 px-5 py-4 hover:bg-muted/40 transition-colors">
            <div>
              <p className="font-medium text-(--color-foreground)">
                {new Date(o.createdAt).toLocaleDateString('en-US', { dateStyle: 'medium' })}
              </p>
              <p className="text-sm text-muted-foreground">
                {o.items.length} item{o.items.length === 1 ? '' : 's'} · {o.status}
              </p>
            </div>
            <span className="font-semibold text-(--color-foreground)">{formatPrice(o.total, o.currency)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
