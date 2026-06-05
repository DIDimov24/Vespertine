const CARD_COUNT = 12
const TABS = ['Favorites', 'Reading', 'Finished']

function BookCardSkeleton() {
  return (
    <div>
      <div className="aspect-2/3 rounded-xl bg-muted animate-pulse shadow-md" />
      <div className="mt-2 space-y-1.5">
        <div className="h-3.5 w-full rounded bg-muted animate-pulse" />
        <div className="h-3.5 w-2/3 rounded bg-muted animate-pulse" />
      </div>
    </div>
  )
}

export default function MyLibraryLoading() {
  return (
    <div className="flex min-h-screen flex-col" style={{ background: 'var(--color-background)' }}>
      <div className="px-8 pb-6 pt-28 md:px-16">
        <div className="h-11 w-56 rounded-lg bg-muted animate-pulse" />
        <div className="mt-2 h-4 w-24 rounded bg-muted animate-pulse" />
      </div>

      <div className="flex gap-1 px-8 md:px-16 mb-8">
        {TABS.map((tab, i) => (
          <div
            key={tab}
            className={`h-9 w-24 rounded-xl animate-pulse ${i === 0 ? 'bg-primary/30' : 'bg-muted'}`}
          />
        ))}
      </div>

      <div className="flex-1 px-8 pb-24 md:px-16">
        <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {Array.from({ length: CARD_COUNT }).map((_, i) => (
            <li key={i}>
              <BookCardSkeleton />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
