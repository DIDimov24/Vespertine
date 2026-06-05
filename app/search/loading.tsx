const CARD_COUNT = 10;

function SearchCardSkeleton() {
  return (
    <div>
      <div className="aspect-2/3 rounded-xl bg-muted animate-pulse" />
      <div className="mt-2.5 space-y-1.5">
        <div className="h-3.5 w-full rounded bg-muted animate-pulse" />
        <div className="h-3.5 w-2/3 rounded bg-muted animate-pulse" />
        <div className="h-3 w-1/2 rounded bg-muted animate-pulse" />
      </div>
    </div>
  );
}

export default function SearchLoading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-8 pb-24 pt-28 md:px-16">
      <div className="h-10 w-64 rounded-lg bg-muted animate-pulse md:h-12 md:w-80" />

      <div className="relative mt-6 max-w-xl">
        <div className="h-13 w-full rounded-2xl bg-muted animate-pulse" />
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {Array.from({ length: CARD_COUNT }).map((_, i) => (
          <li key={i}>
            <SearchCardSkeleton />
          </li>
        ))}
      </ul>
    </div>
  );
}
