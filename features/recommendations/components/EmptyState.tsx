import Link from 'next/link';

/**
 * Shown to logged-in users who have no taste signal yet (no favorites,
 * shelved books, ratings or purchases). Invites them to seed the algorithm.
 */
export function RecommendationsEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 py-24 text-center">
      <p className="font-serif text-2xl text-(--color-foreground)">Nothing to go on yet</p>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        Favorite or rate a few books and we&rsquo;ll start picking volumes that match your taste —
        by author, genre, era and length.
      </p>
      <Link
        href="/library"
        className="mt-5 rounded-2xl border border-border bg-(--color-card) px-6 py-3 text-sm font-medium text-(--color-foreground) transition-colors hover:border-(--color-primary)/50 hover:bg-(--color-primary)/5"
      >
        Browse the library
      </Link>
    </div>
  );
}
