import { Suspense } from 'react'
import { BOOKS } from '@/shared/lib/mock-books'
import { LibraryGrid } from '@/features/library'

export default function Library() {
  return (
    <div className="flex min-h-screen flex-col" style={{ background: 'var(--color-background)' }}>
      <div className="px-8 pb-10 pt-28 md:px-16">
        <span className="mb-3 block text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {BOOKS.length} volumes
        </span>
        <h1 className="font-serif text-6xl font-medium leading-none tracking-tight text-(--color-foreground) md:text-7xl">
          The Library
        </h1>
      </div>

      <div className="flex-1 px-8 pb-24 md:px-16">
        <Suspense fallback={null}>
          <LibraryGrid />
        </Suspense>
      </div>
    </div>
  )
}
