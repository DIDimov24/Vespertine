import { redirect } from 'next/navigation';
import { createServerClient } from '@/shared/lib/supabase/server';
import { fetchAllBooks } from '@/features/books/lib/books-db';
import { LibraryGrid, BackToTop } from '@/features/library';
import { recommendBooks, RecommendationsEmptyState, type SignalInput } from '@/features/recommendations';

// Rank the full catalog server-side but ship only the top matches to the
// client. The grid shows 60 initially and reveals the rest in pages of 60 via
// "Show more" — the catalog itself is never sent to the browser.
const MAX_MATCHES = 240;

export default async function RecommendationsPage() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/');

  // Gather taste signals: shelves/favorites/ratings from user_books …
  const { data: userBooks } = await supabase
    .from('user_books')
    .select('book_id, is_favorited, status, rating')
    .eq('user_id', user.id);

  // … and owned books from the user's orders.
  const { data: orderRows } = await supabase.from('orders').select('id').eq('user_id', user.id);
  const orderIds = (orderRows ?? []).map(o => o.id as string);
  let ownedIds: string[] = [];
  if (orderIds.length > 0) {
    const { data: items } = await supabase.from('order_items').select('book_id').in('order_id', orderIds);
    ownedIds = [...new Set((items ?? []).map(i => i.book_id as string))];
  }

  // Merge into one signal per book.
  const signalsById = new Map<string, SignalInput>();
  const ensure = (bookId: string): SignalInput => {
    let s = signalsById.get(bookId);
    if (!s) {
      s = { bookId, favorited: false, status: null, rating: null, owned: false };
      signalsById.set(bookId, s);
    }
    return s;
  };
  for (const row of userBooks ?? []) {
    const s = ensure(row.book_id as string);
    s.favorited = Boolean(row.is_favorited);
    s.status = (row.status as SignalInput['status']) ?? null;
    s.rating = (row.rating as number | null) ?? null;
  }
  for (const id of ownedIds) ensure(id).owned = true;

  const hasSignal = signalsById.size > 0;

  const ranked = hasSignal ? recommendBooks(await fetchAllBooks(), [...signalsById.values()], { limit: MAX_MATCHES }) : [];
  const books = ranked.map(r => r.book);
  const scores: Record<string, number> = Object.fromEntries(ranked.map(r => [r.book.id, r.score]));

  return (
    <div className="flex min-h-screen flex-col" style={{ background: 'var(--color-background)' }}>
      <div className="px-8 pb-10 pt-28 md:px-16">
        <span className="mb-3 block text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {books.length > 0 ? `${books.length} picks` : 'Personalized'}
        </span>
        <h1 className="font-serif text-6xl font-medium leading-none tracking-tight text-(--color-foreground) md:text-7xl">
          For You
        </h1>
        <p className="mt-3 max-w-md text-sm text-muted-foreground">
          Chosen from your favorites, shelves, ratings and library — matched on author, genre, era and length.
        </p>
      </div>
      <div className="flex-1 px-8 pb-24 md:px-16">
        {books.length > 0 ? <LibraryGrid books={books} scores={scores} /> : <RecommendationsEmptyState />}
      </div>
      <BackToTop />
    </div>
  );
}
