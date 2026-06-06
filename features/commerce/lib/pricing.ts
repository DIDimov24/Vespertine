import type { CartItem } from '../types';

export function formatPrice(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
}

export function cartTotal(items: CartItem[]): number {
  const sum = items.reduce((acc, i) => acc + i.book.price * i.quantity, 0);
  return Math.round(sum * 100) / 100;
}

export function cartCount(items: CartItem[]): number {
  return items.reduce((acc, i) => acc + i.quantity, 0);
}
