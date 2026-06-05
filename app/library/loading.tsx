import { BookGridCardSkeleton } from '@/features/library'

const CARD_COUNT = 18;

export default function LibraryLoading() {
  return (
    <div
      className="flex min-h-screen flex-col"
      style={{ background: 'var(--color-background)' }}
    >
      <div className="px-8 pb-10 pt-28 md:px-16">
        <div className="mb-3 h-3 w-20 rounded bg-muted animate-pulse" />
        <div className="h-14 w-72 rounded-lg bg-muted animate-pulse md:h-16 md:w-96" />
      </div>

      <div className="flex-1 px-8 pb-24 md:px-16">
        <div className="space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-9 w-24 rounded-xl bg-muted animate-pulse" />
              ))}
            </div>
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-muted animate-pulse" />
              <div className="h-9 w-20 rounded-xl bg-muted animate-pulse" />
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {Array.from({ length: CARD_COUNT }).map((_, i) => (
              <li key={i}>
                <BookGridCardSkeleton />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
