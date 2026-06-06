'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { placeOrder } from '../actions';
import { useCart } from '../hooks/use-cart';
import { formatPrice } from '../lib/pricing';
import type { CheckoutFormData } from '../types';

const EMPTY: CheckoutFormData = {
  billName: '', billEmail: '', shipLine1: '', shipLine2: '',
  shipCity: '', shipRegion: '', shipPostal: '', shipCountry: '',
};

const field = 'w-full px-3 py-2 rounded-xl bg-muted/60 border border-border/50 text-sm text-(--color-foreground) outline-none focus:border-(--color-primary)/40';

// Card field formatters: digits only, grouped for readability.
function formatCardNumber(value: string): string {
  return value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
}
function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  return digits.length <= 2 ? digits : `${digits.slice(0, 2)}/${digits.slice(2)}`;
}
function formatCvc(value: string): string {
  return value.replace(/\D/g, '').slice(0, 4);
}

// Validates a MM/YY string: month 01-12, not expired.
function isValidExpiry(value: string): boolean {
  const match = /^(\d{2})\/(\d{2})$/.exec(value);
  if (!match) return false;
  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  if (month < 1 || month > 12) return false;
  const now = new Date();
  const endOfMonth = new Date(year, month, 0, 23, 59, 59);
  return endOfMonth >= now;
}

export function CheckoutForm({ total }: { total: number }) {
  const router = useRouter();
  const { setCount } = useCart();
  const [form, setForm] = useState(EMPTY);
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '' });
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  function set<K extends keyof CheckoutFormData>(key: K, value: string) {
    setForm(f => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const digits = card.number.replace(/\D/g, '');
    if (digits.length !== 16) {
      setError('Card number must be 16 digits.');
      return;
    }
    if (!isValidExpiry(card.expiry)) {
      setError('Enter a valid, unexpired expiry (MM/YY).');
      return;
    }
    if (card.cvc.length < 3) {
      setError('CVC must be 3 or 4 digits.');
      return;
    }
    setPending(true);
    const res = await placeOrder(form);
    if ('error' in res) {
      setError(res.error);
      setPending(false);
      return;
    }
    setCount(0);
    router.push(`/checkout/success?order=${res.orderId}`);
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6 max-w-xl">
      <fieldset className="flex flex-col gap-3">
        <legend className="font-serif text-lg text-(--color-foreground) mb-1">Billing</legend>
        <input className={field} placeholder="Full name *" value={form.billName} onChange={e => set('billName', e.target.value)} />
        <input className={field} type="email" placeholder="Email *" value={form.billEmail} onChange={e => set('billEmail', e.target.value)} />
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <legend className="font-serif text-lg text-(--color-foreground) mb-1">Shipping</legend>
        <input className={field} placeholder="Address line 1 *" value={form.shipLine1} onChange={e => set('shipLine1', e.target.value)} />
        <input className={field} placeholder="Address line 2" value={form.shipLine2} onChange={e => set('shipLine2', e.target.value)} />
        <div className="grid grid-cols-2 gap-3">
          <input className={field} placeholder="City *" value={form.shipCity} onChange={e => set('shipCity', e.target.value)} />
          <input className={field} placeholder="State / Region *" value={form.shipRegion} onChange={e => set('shipRegion', e.target.value)} />
          <input className={field} placeholder="Postal code *" value={form.shipPostal} onChange={e => set('shipPostal', e.target.value)} />
          <input className={field} placeholder="Country *" value={form.shipCountry} onChange={e => set('shipCountry', e.target.value)} />
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <legend className="font-serif text-lg text-(--color-foreground) mb-1">Payment (mock)</legend>
        <input className={field} placeholder="1234 5678 9012 3456" inputMode="numeric" autoComplete="cc-number" value={card.number} onChange={e => setCard(c => ({ ...c, number: formatCardNumber(e.target.value) }))} />
        <div className="grid grid-cols-2 gap-3">
          <input className={field} placeholder="MM/YY" inputMode="numeric" autoComplete="cc-exp" value={card.expiry} onChange={e => setCard(c => ({ ...c, expiry: formatExpiry(e.target.value) }))} />
          <input className={field} placeholder="CVC" inputMode="numeric" autoComplete="cc-csc" value={card.cvc} onChange={e => setCard(c => ({ ...c, cvc: formatCvc(e.target.value) }))} />
        </div>
      </fieldset>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button type="submit" disabled={pending}
        className="px-6 py-3 rounded-xl bg-(--color-primary) text-(--color-primary-foreground) font-medium hover:opacity-90 transition-opacity disabled:opacity-60">
        {pending ? 'Processing…' : `Pay ${formatPrice(total)}`}
      </button>
    </form>
  );
}
