"use client"

import { motion, useReducedMotion } from 'framer-motion'
import { BOOKS } from '@/features/books'
import {
  bookDecade,
  decadeLabel,
  genresOf,
  languageLabel,
  lengthBucket,
  readingTimeMinutes,
  sortComparator,
  uniqueAuthors,
  uniqueDecades,
  uniqueGenres,
  uniqueLanguages,
  MOODS,
  LENGTH_BUCKETS,
} from '@/shared/lib/book-facets'
import { useLibraryFilters, type FacetKey } from '../hooks/use-library-filters'
import { FilterBar } from './FilterBar'
import { ActiveChips, type Chip } from './ActiveChips'
import { BookGridCard } from './BookGridCard'
import { BookSpine } from './BookSpine'
import { ViewToggle } from './ViewToggle'
import { SurpriseButton } from './SurpriseButton'
import type { FilterOption } from './FilterDropdown'

const AVAILABILITY_OPTIONS: FilterOption[] = [
  { value: 'in-library', label: 'In library' },
  { value: 'preorder', label: 'Preorder' },
]

const LENGTH_OPTIONS: FilterOption[] = LENGTH_BUCKETS.map(b => ({ value: b.id, label: b.label }))
const LENGTH_SHORT: Record<string, string> = { short: 'Short', medium: 'Medium', tome: 'Tome' }

function intersects(a: string[], b: string[]): boolean {
  return a.some(v => b.includes(v))
}

export function LibraryGrid() {
  const { filters, toggle, removeValue, setSort, setReadingMax, setView, clearAll } =
    useLibraryFilters()
  const reduce = useReducedMotion()

  const options = {
    genres: uniqueGenres(BOOKS).map(g => ({ value: g, label: g })),
    moods: MOODS.map(m => ({ value: m, label: m })),
    decades: uniqueDecades(BOOKS).map(d => ({ value: String(d), label: decadeLabel(d) })),
    authors: uniqueAuthors(BOOKS).map(a => ({ value: a, label: a })),
    languages: uniqueLanguages(BOOKS).map(l => ({ value: l, label: languageLabel(l) })),
    availability: AVAILABILITY_OPTIONS,
    lengths: LENGTH_OPTIONS,
  }

  const readingBounds = (() => {
    const times = BOOKS.map(readingTimeMinutes)
    const min = Math.floor(Math.min(...times) / 30) * 30
    const max = Math.ceil(Math.max(...times) / 30) * 30
    return { min, max }
  })()

  const results = (() => {
    const filtered = BOOKS.filter(book => {
      if (filters.genres.length && !intersects(genresOf(book), filters.genres)) return false
      if (filters.moods.length && !intersects(book.moods, filters.moods)) return false
      if (filters.decades.length && !filters.decades.includes(String(bookDecade(book)))) return false
      if (filters.authors.length && !intersects(book.volumeInfo.authors, filters.authors)) return false
      if (filters.languages.length && !filters.languages.includes(book.language)) return false
      if (filters.availability.length && !filters.availability.includes(book.availability)) return false
      if (filters.lengths.length && !filters.lengths.includes(lengthBucket(book.volumeInfo.pageCount))) return false
      if (filters.readingMax != null && readingTimeMinutes(book) > filters.readingMax) return false
      return true
    })
    return filtered.sort(sortComparator(filters.sort))
  })()

  const chips: Chip[] = (() => {
    const out: Chip[] = []
    const push = (key: FacetKey, value: string, label: string) =>
      out.push({ id: `${key}:${value}`, label, onRemove: () => removeValue(key, value) })

    filters.genres.forEach(v => push('genres', v, v))
    filters.moods.forEach(v => push('moods', v, v))
    filters.decades.forEach(v => push('decades', v, decadeLabel(Number(v))))
    filters.authors.forEach(v => push('authors', v, v))
    filters.languages.forEach(v => push('languages', v, languageLabel(v)))
    filters.availability.forEach(v =>
      push('availability', v, v === 'preorder' ? 'Preorder' : 'In library'),
    )
    filters.lengths.forEach(v => push('lengths', v, LENGTH_SHORT[v] ?? v))
    if (filters.readingMax != null) {
      out.push({
        id: 'reading',
        label: `≤ ${Math.round(filters.readingMax / 60)}h read`,
        onRemove: () => setReadingMax(null),
      })
    }
    return out
  })()

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <FilterBar
          filters={filters}
          options={options}
          readingBounds={readingBounds}
          onToggle={toggle}
          onSort={setSort}
          onReadingMax={setReadingMax}
        />
        <div className="flex items-center gap-2.5">
          <SurpriseButton books={results} />
          <ViewToggle view={filters.view} onChange={setView} />
        </div>
      </div>

      <ActiveChips
        chips={chips}
        resultCount={results.length}
        total={BOOKS.length}
        onClearAll={clearAll}
      />

      {results.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 py-20 text-center">
          <p className="font-serif text-xl text-(--color-foreground)">No volumes match those filters</p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-3 text-sm font-medium text-(--color-primary) underline-offset-4 hover:underline"
          >
            Clear all filters
          </button>
        </div>
      ) : filters.view === 'spine' ? (
        <motion.div
          key={`spine:${JSON.stringify(filters)}`}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.35 }}
          className="flex flex-wrap items-end gap-1.5 rounded-2xl border-b-4 border-(--color-primary)/30 bg-black/[0.03] px-3 pb-1 pt-6 dark:bg-white/[0.02]"
        >
          {results.map(book => (
            <BookSpine key={book.id} book={book} />
          ))}
        </motion.div>
      ) : (
        <motion.ul
          // Re-key on the filter signature so the reveal replays when results change.
          key={`cover:${JSON.stringify(filters)}`}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: reduce ? 0 : 0.035 } },
          }}
          className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
        >
          {results.map(book => (
            <motion.li
              key={book.id}
              variants={{
                hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { type: 'spring', stiffness: 120, damping: 18 },
                },
              }}
            >
              <BookGridCard book={book} />
            </motion.li>
          ))}
        </motion.ul>
      )}
    </div>
  )
}
