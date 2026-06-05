import { fetchBooks } from '@/features/books/lib/books-db';
import { SearchResults } from '@/features/search';

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = '' } = await searchParams;
  const books = q.trim() ? await fetchBooks({ query: q }) : [];
  return <SearchResults initialQuery={q} books={books} />;
}
