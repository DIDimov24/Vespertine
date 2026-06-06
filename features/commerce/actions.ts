'use server';

import { revalidatePath } from 'next/cache';
import { createServerClient } from '@/shared/lib/supabase/server';
import { getCart, getCartCount } from './lib/cart-db';
import type { CartItem, CheckoutFormData } from './types';

type ActionError = { error: string };

export async function addToCart(bookId: string): Promise<{ count: number } | ActionError> {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Please sign in to add to cart.' };

  const { data: existing } = await supabase
    .from('cart_items')
    .select('quantity')
    .eq('user_id', user.id).eq('book_id', bookId)
    .single();

  if (existing) {
    await supabase.from('cart_items')
      .update({ quantity: existing.quantity + 1 })
      .eq('user_id', user.id).eq('book_id', bookId);
  } else {
    const { error } = await supabase.from('cart_items')
      .insert({ user_id: user.id, book_id: bookId, quantity: 1 });
    if (error) return { error: 'Could not add to cart.' };
  }

  revalidatePath('/cart');
  return { count: await getCartCount() };
}

export async function updateQty(bookId: string, quantity: number): Promise<CartItem[] | ActionError> {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Please sign in.' };

  if (quantity <= 0) {
    await supabase.from('cart_items').delete()
      .eq('user_id', user.id).eq('book_id', bookId);
  } else {
    await supabase.from('cart_items').update({ quantity })
      .eq('user_id', user.id).eq('book_id', bookId);
  }
  revalidatePath('/cart');
  return getCart();
}

export async function removeFromCart(bookId: string): Promise<CartItem[] | ActionError> {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Please sign in.' };
  await supabase.from('cart_items').delete()
    .eq('user_id', user.id).eq('book_id', bookId);
  revalidatePath('/cart');
  return getCart();
}

export async function placeOrder(form: CheckoutFormData): Promise<{ orderId: string } | ActionError> {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Please sign in.' };

  const required: (keyof CheckoutFormData)[] =
    ['billName', 'billEmail', 'shipLine1', 'shipCity', 'shipRegion', 'shipPostal', 'shipCountry'];
  for (const key of required) {
    if (!form[key]?.trim()) return { error: 'Please fill in all required fields.' };
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.billEmail)) {
    return { error: 'Please enter a valid email.' };
  }

  const { data, error } = await supabase.rpc('place_order', {
    p_bill_name: form.billName,
    p_bill_email: form.billEmail,
    p_ship_line1: form.shipLine1,
    p_ship_line2: form.shipLine2 || null,
    p_ship_city: form.shipCity,
    p_ship_region: form.shipRegion,
    p_ship_postal: form.shipPostal,
    p_ship_country: form.shipCountry,
  });

  if (error || !data) {
    return { error: error?.message?.includes('empty') ? 'Your cart is empty.' : 'Payment failed. Try again.' };
  }

  revalidatePath('/cart');
  revalidatePath('/account/orders');
  return { orderId: data as string };
}
