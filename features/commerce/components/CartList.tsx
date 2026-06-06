'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { updateQty, removeFromCart } from '../actions';
import { useCart } from '../hooks/use-cart';
import { formatPrice, cartTotal, cartCount } from '../lib/pricing';
import type { CartItem } from '../types';

export function CartList({ initialItems }: { initialItems: CartItem[] }) {
  const [items, setItems] = useState(initialItems);
  const { setCount } = useCart();

  async function change(bookId: string, quantity: number) {
    const res = await updateQty(bookId, quantity);
    if ('error' in res) return;
    setItems(res);
    setCount(cartCount(res));
  }
  async function remove(bookId: string) {
    const res = await removeFromCart(bookId);
    if ('error' in res) return;
    setItems(res);
    setCount(cartCount(res));
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border/60 py-20 text-center">
        <p className="font-serif text-xl text-(--color-foreground)">Your cart is empty</p>
        <Link href="/library" className="mt-3 inline-block text-sm font-medium text-(--color-primary) hover:underline">
          Browse the library
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <ul className="flex flex-col divide-y divide-border/60">
        {items.map(({ book, quantity }) => (
          <li key={book.id} className="flex items-center gap-4 py-4">
            <Image
              src={book.volumeInfo.imageLinks.thumbnail}
              alt={book.volumeInfo.title}
              width={48} height={72}
              className="rounded shadow-sm object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="font-serif text-(--color-foreground) truncate">{book.volumeInfo.title}</p>
              <p className="text-sm text-muted-foreground">{formatPrice(book.price)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => change(book.id, quantity - 1)} aria-label="Decrease"
                className="p-1.5 rounded-lg hover:bg-muted/60"><Minus size={14} /></button>
              <span className="w-6 text-center text-sm">{quantity}</span>
              <button onClick={() => change(book.id, quantity + 1)} aria-label="Increase"
                className="p-1.5 rounded-lg hover:bg-muted/60"><Plus size={14} /></button>
            </div>
            <p className="w-20 text-right font-medium text-(--color-foreground)">
              {formatPrice(book.price * quantity)}
            </p>
            <button onClick={() => remove(book.id)} aria-label="Remove"
              className="p-1.5 rounded-lg text-muted-foreground hover:text-red-500 hover:bg-muted/60">
              <Trash2 size={16} />
            </button>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between border-t border-border pt-4">
        <span className="text-lg font-medium text-(--color-foreground)">Subtotal</span>
        <span className="text-lg font-semibold text-(--color-foreground)">{formatPrice(cartTotal(items))}</span>
      </div>
      <Link href="/checkout"
        className="self-end px-6 py-2.5 rounded-xl bg-(--color-primary) text-(--color-primary-foreground) text-sm font-medium hover:opacity-90 transition-opacity">
        Proceed to checkout
      </Link>
    </div>
  );
}
