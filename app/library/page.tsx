import { Suspense } from 'react'
import { fetchBooks } from '@/features/books/lib/books-db'
import { LibraryGrid, BackToTop } from '@/features/library'

type SearchParams = { [key: string]: string | string[] | undefined }

function toArray(val: string | string[] | undefined): string[] {
  if (!val) return []
  return Array.isArray(val) ? val : val.split(',').filter(Boolean)
}

export default async function Library({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams
  const genres = toArray(params.g)
  const authors = toArray(params.a)
  const languages = toArray(params.l)

  const books = await fetchBooks({
    genres: genres.length ? genres : undefined,
    authors: authors.length ? authors : undefined,
    language: languages.length === 1 ? languages[0] : undefined,
  })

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
        <Suspense fallback={null}>
          <LibraryGrid key={`${genres.join(',')}-${authors.join(',')}-${languages.join(',')}`} books={books} />
        </Suspense>
      </div>
      <BackToTop />
    </div>
  )
}
