/**
 * Seed the Supabase books table with ~3000+ books from Google Books API.
 *
 * Usage:
 *   npx tsx scripts/seed-books.ts
 *
 * Requires in .env:
 *   GOOGLE_BOOKS_API_KEY      - console.cloud.google.com → Books API → create key
 *   SUPABASE_SERVICE_ROLE_KEY - Supabase dashboard → Project Settings → API → service_role
 */

import { readFileSync } from 'fs';
import { join } from 'path';
import { createClient } from '@supabase/supabase-js';

try {
  const raw = readFileSync(join(process.cwd(), '.env'), 'utf-8');
  for (const line of raw.split('\n')) {
    const m = line.match(/^([^#=\s][^=]*)=(.*)$/);
    if (m) process.env[m[1].trim()] ??= m[2].trim().replace(/^['"]|['"]$/g, '');
  }
} catch {}

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

const API_KEY = process.env.GOOGLE_BOOKS_API_KEY;

const QUERIES = [
  'subject:fiction',
  'subject:fantasy',
  'subject:science+fiction',
  'subject:mystery',
  'subject:thriller',
  'subject:romance',
  'subject:horror',
  'subject:biography',
  'subject:history',
  'subject:philosophy',
  'subject:psychology',
  'subject:classics',
  'subject:historical+fiction',
  'subject:young+adult',
  'subject:adventure',
  'subject:poetry',
  'subject:drama',
  'subject:short+stories',
  'subject:dystopian',
  'subject:crime',
  'subject:memoir',
  'subject:mythology',
  'subject:western',
  'subject:graphic+novel',
  'subject:self-help',
];

const PAGES_PER_QUERY = 5;
const MAX_RESULTS = 40;
const PARALLEL_BATCH = 3;
const INSERT_BATCH = 200;

type GBVolume = {
  id: string;
  volumeInfo: {
    title?: string;
    authors?: string[];
    description?: string;
    publishedDate?: string;
    categories?: string[];
    pageCount?: number;
    imageLinks?: {
      thumbnail?: string;
      smallThumbnail?: string;
      small?: string;
      medium?: string;
    };
    averageRating?: number;
    language?: string;
  };
};

type BookInsert = {
  id: string;
  title: string;
  authors: string[];
  description: string;
  published_date: string;
  categories: string[];
  page_count: number;
  thumbnail: string;
  small_cover: string | null;
  medium_cover: string | null;
  rating: number | null;
  language: string;
};

function https(url?: string): string {
  return (url ?? '').replace('http:', 'https:');
}

function mapVolume(v: GBVolume): BookInsert | null {
  const info = v.volumeInfo;
  if (!info.title) return null;
  const thumbnail = https(info.imageLinks?.thumbnail);
  if (!thumbnail) return null;
  return {
    id: v.id,
    title: info.title,
    authors: info.authors ?? ['Unknown'],
    description: info.description ?? '',
    published_date: info.publishedDate ?? '',
    categories: info.categories ?? [],
    page_count: info.pageCount ?? 0,
    thumbnail,
    small_cover: https(info.imageLinks?.small) || null,
    medium_cover: https(info.imageLinks?.medium) || null,
    rating: info.averageRating ?? null,
    language: info.language ?? 'en',
  };
}

async function fetchPage(query: string, startIndex: number): Promise<BookInsert[]> {
  const url = new URL('https://www.googleapis.com/books/v1/volumes');
  url.searchParams.set('q', query);
  url.searchParams.set('maxResults', String(MAX_RESULTS));
  url.searchParams.set('startIndex', String(startIndex));
  url.searchParams.set('printType', 'books');
  if (API_KEY) {
    url.searchParams.set('key', API_KEY);
  }

  try {
    const res = await fetch(url.toString(), { signal: AbortSignal.timeout(15_000) });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.items ?? []).map(mapVolume).filter(Boolean) as BookInsert[];
  } catch {
    return [];
  }
}

async function fetchQuery(query: string): Promise<BookInsert[]> {
  const offsets = Array.from({ length: PAGES_PER_QUERY }, (_, i) => i * MAX_RESULTS);
  const pages = await Promise.all(offsets.map(start => fetchPage(query, start)));
  const books = pages.flat();
  console.log(`${query}: ${books.length} books`);
  return books;
}

async function insertBatch(books: BookInsert[]): Promise<void> {
  const { error } = await supabase
    .from('books')
    .upsert(books, { onConflict: 'id', ignoreDuplicates: true });

  if (error) {
    console.error('Insert error:', error.message);
  }
}

async function main() {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    console.error('Missing SUPABASE_SERVICE_ROLE_KEY in .env');
    process.exit(1);
  }

  if (!API_KEY) {
    console.warn(
      'No GOOGLE_BOOKS_API_KEY - using unauthenticated (1000 req/day shared limit)\n',
    );
  }

  console.log(
    `Fetching ${QUERIES.length} subjects x ${PAGES_PER_QUERY} pages = ${QUERIES.length * PAGES_PER_QUERY} requests...\n`,
  );

  const seen = new Set<string>();
  const all: BookInsert[] = [];

  for (let i = 0; i < QUERIES.length; i += PARALLEL_BATCH) {
    const batch = QUERIES.slice(i, i + PARALLEL_BATCH);
    const results = await Promise.all(batch.map(fetchQuery));
    for (const books of results) {
      for (const book of books) {
        if (!seen.has(book.id)) {
          seen.add(book.id);
          all.push(book);
        }
      }
    }
  }

  console.log(`\nFetched ${all.length} unique books. Inserting into Supabase...`);

  for (let i = 0; i < all.length; i += INSERT_BATCH) {
    await insertBatch(all.slice(i, i + INSERT_BATCH));
    process.stdout.write(`\r  ${Math.min(i + INSERT_BATCH, all.length)} / ${all.length}`);
  }

  console.log(`\n\nDone! ${all.length} books in Supabase.`);
}

main().catch(console.error);
