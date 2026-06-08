import { fetchAllBooks } from '@/features/books/lib/books-db'
import { LibraryGrid, BackToTop } from '@/features/library'

export default async function Library() {
  const books = await fetchAllBooks()

  return (
    <div className="flex min-h-screen flex-col" style={{ background: 'var(--color-background)' }}>
      <div className="px-8 pb-10 pt-28 md:px-16">
        <span className="mb-3 block text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {books.length} volumes
        </span>
        <h1 className="font-serif text-6xl font-medium leading-none tracking-tight text-(--color-foreground) md:text-7xl">
          The Library
        </h1>
      </div>
      <div className="flex-1 px-8 pb-24 md:px-16">
        <LibraryGrid books={books} />
      </div>
      <BackToTop />
    </div>
  )
}
