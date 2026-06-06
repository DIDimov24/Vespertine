import type { Book } from '@/shared/lib/types';

export type CartItem = {
  bookId: string;
  quantity: number;
  book: Book;
};

export type OrderItem = {
  bookId: string;
  title: string;
  unitPrice: number;
  quantity: number;
};

export type Order = {
  id: string;
  status: string;
  currency: string;
  subtotal: number;
  total: number;
  billName: string;
  billEmail: string;
  shipLine1: string;
  shipLine2: string | null;
  shipCity: string;
  shipRegion: string;
  shipPostal: string;
  shipCountry: string;
  createdAt: string;
  items: OrderItem[];
};

export type CheckoutFormData = {
  billName: string;
  billEmail: string;
  shipLine1: string;
  shipLine2: string;
  shipCity: string;
  shipRegion: string;
  shipPostal: string;
  shipCountry: string;
};
