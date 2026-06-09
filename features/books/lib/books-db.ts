import { createServerClient } from '@/shared/lib/supabase/server';
import type { Book } from '@/shared/lib/types';

type BookRow = {
  id: string;
  title: string;
  authors: string[];
  description?: string | null;
  published_date: string;
  categories: string[];
  page_count: number;
  thumbnail: string;
  small_cover: string | null;
  medium_cover: string | null;
  dominant_color: string | null;
  rating: number | null;
  language: string;
  price: number;
};

function rowToBook(row: BookRow): Book {
  return {
    id: row.id,
    volumeInfo: {
      title: row.title,
      authors: row.authors,
      description: row.description ?? '',
      publishedDate: row.published_date,
      categories: row.categories,
      pageCount: row.page_count,
      imageLinks: {
        thumbnail: row.thumbnail,
        small: row.small_cover ?? undefined,
        medium: row.medium_cover ?? undefined,
      },
    },
    dominantColor: row.dominant_color ?? undefined,
    googleRating: row.rating ?? undefined,
    language: row.language,
    price: row.price,
  };
}

const COLS =
  'id,title,authors,description,published_date,categories,page_count,thumbnail,small_cover,medium_cover,dominant_color,rating,language,price';

const LIGHT_COLS =
  'id,title,authors,published_date,categories,page_count,thumbnail,small_cover,medium_cover,dominant_color,rating,language,price';

export async function fetchAllBooks(): Promise<Book[]> {
  const supabase = await createServerClient();
  const PAGE = 1000;
  const rows: BookRow[] = [];
  for (let offset = 0; ; offset += PAGE) {
    const { data, error } = await supabase
      .from('books')
      .select(LIGHT_COLS)
      .order('rating', { ascending: false, nullsFirst: false })
      .order('id', { ascending: true })
      .range(offset, offset + PAGE - 1);
    if (error || !data) break;
    rows.push(...(data as BookRow[]));
    if (data.length < PAGE) break;
  }
  return rows.map(rowToBook);
}

export async function fetchBooks(
  params: {
    query?: string;
    genres?: string[];
    authors?: string[];
    language?: string;
    limit?: number;
    offset?: number;
  } = {},
): Promise<Book[]> {
  const supabase = await createServerClient();
  const limit = params.limit ?? 100;
  const offset = params.offset ?? 0;

  let q = supabase
    .from('books')
    .select(COLS)
    .range(offset, offset + limit - 1);

  const rawQuery = params.query?.trim() ?? '';
  if (rawQuery) {
    if (rawQuery.length <= 3) {
      q = q.ilike('title', `%${rawQuery}%`);
    } else {
      q = q.textSearch('fts', rawQuery, { type: 'websearch', config: 'english' });
    }
  }
  if (params.genres?.length) {
    q = q.overlaps('categories', params.genres);
  }
  if (params.authors?.length) {
    q = q.overlaps('authors', params.authors);
  }
  if (params.language) {
    q = q.eq('language', params.language);
  }
  if (!rawQuery) {
    q = q.order('rating', { ascending: false, nullsFirst: false });
  }

  const { data, error } = await q;
  if (error || !data) return [];
  return (data as BookRow[]).map(rowToBook);
}

export async function fetchBook(id: string): Promise<Book | null> {
  const supabase = await createServerClient();
  const { data, error } = await supabase.from('books').select(COLS).eq('id', id).single();
  if (error || !data) return null;
  return rowToBook(data as BookRow);
}
