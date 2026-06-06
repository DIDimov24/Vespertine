import { createServerClient } from '@/shared/lib/supabase/server';
import type { Order } from '../types';

type OrderRow = {
  id: string; status: string; currency: string;
  subtotal: number; total: number;
  bill_name: string; bill_email: string;
  ship_line1: string; ship_line2: string | null; ship_city: string;
  ship_region: string; ship_postal: string; ship_country: string;
  created_at: string;
  order_items: {
    book_id: string; title_snapshot: string;
    unit_price_snapshot: number; quantity: number;
  }[];
};

function rowToOrder(row: OrderRow): Order {
  return {
    id: row.id, status: row.status, currency: row.currency,
    subtotal: row.subtotal, total: row.total,
    billName: row.bill_name, billEmail: row.bill_email,
    shipLine1: row.ship_line1, shipLine2: row.ship_line2, shipCity: row.ship_city,
    shipRegion: row.ship_region, shipPostal: row.ship_postal, shipCountry: row.ship_country,
    createdAt: row.created_at,
    items: (row.order_items ?? []).map(i => ({
      bookId: i.book_id, title: i.title_snapshot,
      unitPrice: i.unit_price_snapshot, quantity: i.quantity,
    })),
  };
}

const COLS =
  'id,status,currency,subtotal,total,bill_name,bill_email,ship_line1,ship_line2,ship_city,ship_region,ship_postal,ship_country,created_at,order_items(book_id,title_snapshot,unit_price_snapshot,quantity)';

export async function fetchOrders(): Promise<Order[]> {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];
  const { data } = await supabase
    .from('orders').select(COLS)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });
  return ((data ?? []) as OrderRow[]).map(rowToOrder);
}

export async function fetchOrder(id: string): Promise<Order | null> {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase
    .from('orders').select(COLS)
    .eq('user_id', user.id).eq('id', id).single();
  return data ? rowToOrder(data as OrderRow) : null;
}
