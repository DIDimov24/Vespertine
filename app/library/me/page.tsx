import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createServerClient } from '@/shared/lib/supabase/server';
import { fetchBook } from '@/features/books/lib/books-db';
import { BookCard } from '@/features/books';
import { GoalStrip } from '@/features/library/components/GoalStrip';
import type { Book } from '@/shared/lib/types';

type Tab = 'favorites' | 'reading' | 'finished';

const TABS: { id: Tab; label: string; status?: string; isFav?: boolean }[] = [
  { id: 'favorites', label: 'Favorites', isFav: true },
  { id: 'reading', label: 'Reading', status: 'reading' },
  { id: 'finished', label: 'Finished', status: 'finished' },
];

const SKELETON_COUNT = 14;

const GRID_CLASS =
  'grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6';

function Book3DSkeleton() {
  const W = 118;
  const H = 172;
  const D = 22;

  return (
    <div
      className="relative shrink-0"
      style={{ width: W + 34, height: H + 34, perspective: 1000 }}
    >
      <div
        className="absolute bg-black/15 blur-md"
        style={{
          bottom: 10,
          left: '50%',
          width: W * 0.72,
          height: 14,
          transform: 'translateX(-50%)',
          borderRadius: '50%',
        }}
      />
      <div
        className="absolute left-1/2 top-1/2 animate-pulse"
        style={{
          width: W,
          height: H,
          transformStyle: 'preserve-3d',
          transform: 'translate(-50%, -50%) rotateY(-26deg) rotateX(4deg)',
        }}
      >
        <div className="absolute inset-0 rounded-[2px_6px_6px_2px] bg-muted shadow-md" />
        <div
          className="absolute top-0 rounded-l-xs bg-muted-foreground/20"
          style={{
            width: D,
            height: H,
            left: 0,
            transformOrigin: 'left center',
            transform: 'rotateY(90deg)',
          }}
        />
      </div>
    </div>
  );
}

function TabGridSkeleton() {
  return (
    <div className="flex flex-wrap gap-x-12 gap-y-12">
      {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
        <Book3DSkeleton key={i} />
      ))}
    </div>
  );
}

async function TabGrid({ userId, tab }: { userId: string; tab: Tab }) {
  const supabase = await createServerClient();

  let query = supabase
    .from('user_books')
    .select('book_id, current_page')
    .eq('user_id', userId);
  if (tab === 'favorites') query = query.eq('is_favorited', true);
  else query = query.eq('status', tab === 'reading' ? 'reading' : 'finished');

  const { data: rows } = await query;

  const progressMap: Record<string, number | null> = Object.fromEntries(
    (rows ?? []).map(r => [
      r.book_id,
      (r as { book_id: string; current_page?: number | null }).current_page ?? null,
    ]),
  );

  const books: Book[] = (
    await Promise.all((rows ?? []).map(r => fetchBook(r.book_id)))
  ).filter((b): b is Book => b !== null);

  if (books.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 py-20 text-center">
        <p className="font-serif text-xl text-(--color-foreground)">Nothing here yet</p>
        <Link
          href="/library"
          className="mt-3 text-sm font-medium text-(--color-primary) underline-offset-4 hover:underline"
        >
          Browse the library
        </Link>
      </div>
    );
  }

  return (
    <ul className={GRID_CLASS}>
      {books.map(book => {
        const cp = progressMap[book.id];
        const pc = book.volumeInfo.pageCount;
        const progress = cp != null && pc > 0 ? cp / pc : undefined;
        return (
          <li key={book.id}>
            <BookCard book={book} progress={progress} />
          </li>
        );
      })}
    </ul>
  );
}

export default async function MyLibraryPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/');

  const { data: profile } = await supabase
    .from('profiles')
    .select('username, reading_goal')
    .eq('id', user.id)
    .single();

  const { count: finishedCount } = await supabase
    .from('user_books')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id)
    .eq('status', 'finished');

  const params = await searchParams;
  const activeTab: Tab = (params.tab as Tab) ?? 'favorites';

  let countQuery = supabase
    .from('user_books')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id);
  if (activeTab === 'favorites') countQuery = countQuery.eq('is_favorited', true);
  else
    countQuery = countQuery.eq(
      'status',
      activeTab === 'reading' ? 'reading' : 'finished',
    );
  const { count: volumesCount } = await countQuery;

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{ background: 'var(--color-background)' }}
    >
      <div className="px-8 pb-6 pt-28 md:px-16">
        <h1 className="font-serif text-5xl font-medium leading-none tracking-tight text-(--color-foreground) mb-2">
          {profile?.username ?? 'My Library'}
        </h1>
        <p className="text-sm text-muted-foreground">{volumesCount ?? 0} volumes</p>
      </div>

      <div className="px-8 md:px-16 mb-6">
        <GoalStrip
          userId={user.id}
          initialGoal={profile?.reading_goal ?? null}
          finishedCount={finishedCount ?? 0}
        />
      </div>

      <div className="flex gap-1 px-8 md:px-16 mb-8">
        {TABS.map(tab => (
          <Link
            key={tab.id}
            href={`/library/me?tab=${tab.id}`}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-(--color-primary) text-(--color-primary-foreground)'
                : 'text-muted-foreground hover:text-(--color-foreground) hover:bg-muted/60'
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      <div className="flex-1 px-8 pb-24 md:px-16">
        <Suspense key={activeTab} fallback={<TabGridSkeleton />}>
          <TabGrid userId={user.id} tab={activeTab} />
        </Suspense>
      </div>
    </div>
  );
}
