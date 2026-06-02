import { Suspense } from 'react'
import { SearchResults } from '@/features/search'

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q = '' } = await searchParams
  return (
    <Suspense fallback={null}>
      <SearchResults initialQuery={q} />
    </Suspense>
  )
}
