"use client"

import { useCallback } from 'react'
import {
  parseAsArrayOf,
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from 'nuqs'
import { DEFAULT_SORT, SORTS, type SortKey } from '@/shared/lib/book-facets'

/**
 * Multi-select facet keys. Each maps to a short query-string param so the
 * Library view is shareable and survives refresh.
 */
export type FacetKey =
  | 'genres'
  | 'decades'
  | 'authors'
  | 'languages'
  | 'lengths'

export type LibraryView = 'cover' | 'spine'

export type LibraryFilters = Record<FacetKey, string[]> & {
  sort: SortKey
  /** Max reading time in minutes, or null when unconstrained. */
  readingMax: number | null
  view: LibraryView
}

const FACET_KEYS: FacetKey[] = [
  'genres',
  'decades',
  'authors',
  'languages',
  'lengths',
]

const SORT_KEYS = SORTS.map(s => s.id) as SortKey[]

const facetParser = parseAsArrayOf(parseAsString).withDefault([])

const parsers = {
  sort: parseAsStringLiteral(SORT_KEYS).withDefault(DEFAULT_SORT),
  genres: facetParser,
  decades: facetParser,
  authors: facetParser,
  languages: facetParser,
  lengths: facetParser,
  readingMax: parseAsInteger,
  view: parseAsStringLiteral(['cover', 'spine'] as const).withDefault('cover'),
}

// Short, shareable query-string keys.
const urlKeys = {
  sort: 'sort',
  genres: 'g',
  decades: 'd',
  authors: 'a',
  languages: 'l',
  lengths: 'len',
  readingMax: 'rt',
  view: 'view',
}

export function useLibraryFilters() {
  const [filters, setFilters] = useQueryStates(parsers, {
    urlKeys,
    history: 'replace',
    scroll: false,
    clearOnDefault: true,
  })

  const toggle = useCallback(
    (key: FacetKey, value: string) => {
      setFilters(prev => {
        const current = prev[key]
        const next = current.includes(value)
          ? current.filter(v => v !== value)
          : [...current, value]
        return { [key]: next.length ? next : null } as Partial<Record<FacetKey, string[] | null>>
      })
    },
    [setFilters],
  )

  const removeValue = useCallback(
    (key: FacetKey, value: string) => {
      setFilters(prev => {
        const next = prev[key].filter(v => v !== value)
        return { [key]: next.length ? next : null } as Partial<Record<FacetKey, string[] | null>>
      })
    },
    [setFilters],
  )

  const setSort = useCallback(
    (sort: SortKey) => setFilters({ sort }),
    [setFilters],
  )

  const setReadingMax = useCallback(
    (minutes: number | null) => setFilters({ readingMax: minutes }),
    [setFilters],
  )

  const setView = useCallback(
    (view: LibraryView) => setFilters({ view }),
    [setFilters],
  )

  const clearAll = useCallback(() => {
    // Sort and view are intentionally preserved across "clear filters".
    setFilters({
      genres: null,
      decades: null,
      authors: null,
      languages: null,
      lengths: null,
      readingMax: null,
    })
  }, [setFilters])

  let activeCount = filters.readingMax != null ? 1 : 0
  for (const key of FACET_KEYS) activeCount += filters[key].length

  return { filters, toggle, removeValue, setSort, setReadingMax, setView, clearAll, activeCount }
}
