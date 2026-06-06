import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

export default async function CheckoutSuccessPage({
  searchParams,
}: { searchParams: Promise<{ order?: string }> }) {
  const { order } = await searchParams;
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-8 text-center"
      style={{ background: 'var(--color-background)' }}>
      <CheckCircle2 size={48} className="text-(--color-primary)" />
      <h1 className="font-serif text-4xl font-medium text-(--color-foreground)">Payment successful</h1>
      <p className="text-muted-foreground">Thank you for your order.</p>
      <div className="flex gap-3 mt-2">
        {order && (
          <Link href={`/account/orders/${order}`}
            className="px-5 py-2 rounded-xl bg-(--color-primary) text-(--color-primary-foreground) text-sm font-medium hover:opacity-90">
            View order
          </Link>
        )}
        <Link href="/account/orders"
          className="px-5 py-2 rounded-xl border border-border text-sm font-medium text-(--color-foreground) hover:bg-muted/60">
          Payment history
        </Link>
      </div>
    </div>
  );
}
