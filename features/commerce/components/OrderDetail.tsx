import { formatPrice } from '../lib/pricing';
import type { Order } from '../types';

export function OrderDetail({ order }: { order: Order }) {
  return (
    <div className="flex flex-col gap-8 max-w-2xl">
      <div className="flex flex-col gap-1">
        <p className="text-sm text-muted-foreground">
          {new Date(order.createdAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
        </p>
        <p className="text-sm text-muted-foreground">Status: {order.status}</p>
      </div>

      <ul className="flex flex-col divide-y divide-border/60">
        {order.items.map(i => (
          <li key={i.bookId} className="flex justify-between py-3">
            <span className="text-(--color-foreground)">{i.title} ×{i.quantity}</span>
            <span className="text-(--color-foreground)">{formatPrice(i.unitPrice * i.quantity, order.currency)}</span>
          </li>
        ))}
      </ul>

      <div className="flex justify-between border-t border-border pt-4 font-semibold text-(--color-foreground)">
        <span>Total</span><span>{formatPrice(order.total, order.currency)}</span>
      </div>

      <div className="rounded-2xl border border-border/60 p-5 text-sm text-muted-foreground">
        <p className="font-medium text-(--color-foreground) mb-2">Shipped to</p>
        <p>{order.billName}</p>
        <p>{order.shipLine1}{order.shipLine2 ? `, ${order.shipLine2}` : ''}</p>
        <p>{order.shipCity}, {order.shipRegion} {order.shipPostal}</p>
        <p>{order.shipCountry}</p>
      </div>
    </div>
  );
}
