'use server';

import { fetchBooks } from '@/features/books/lib/books-db';
import type { Book } from '@/shared/lib/types';

export async function loadMoreBooks(params: {
  genres?: string[];
  authors?: string[];
  language?: string;
  offset: number;
}): Promise<Book[]> {
  return fetchBooks({
    genres: params.genres?.length ? params.genres : undefined,
    authors: params.authors?.length ? params.authors : undefined,
    language: params.language,
    limit: 100,
    offset: params.offset,
  });
}
