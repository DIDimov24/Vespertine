"use client"

import { useEffect, useRef, useState } from 'react'
import { parseAsString, useQueryState } from 'nuqs'
import { motion, useReducedMotion } from 'framer-motion'
import { Search } from 'lucide-react'
import { BOOKS } from '@/features/books'
import { searchBooks } from '@/shared/lib/search'
import { cn } from '@/shared/lib/utils'
import { SearchResultCard } from './SearchResultCard'

export function SearchResults({ initialQuery }: { initialQuery: string }) {
  const reduce = useReducedMotion()

  const [urlQuery, setUrlQuery] = useQueryState(
    'q',
    parseAsString.withDefault(initialQuery).withOptions({ history: 'replace', scroll: false }),
  )
  const [value, setValue] = useState(urlQuery)
  const [debounced, setDebounced] = useState(urlQuery)
  const inputRef = useRef<HTMLInputElement>(null)

  // Debounce the input.
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), 220)
    return () => clearTimeout(t)
  }, [value])

  // Reflect the debounced query into the URL so results are shareable.
  useEffect(() => {
    setUrlQuery(debounced.trim() ? debounced : null)
  }, [debounced, setUrlQuery])

  const matches = searchBooks(BOOKS, debounced)
  const trimmed = debounced.trim()

  return (
    <div className="mx-auto w-full max-w-6xl px-8 pb-24 pt-28 md:px-16">
      <h1 className="font-serif text-4xl font-medium tracking-tight text-(--color-foreground) md:text-5xl">
        Search the stacks
      </h1>

      <div className="relative mt-6 max-w-xl">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <input
          ref={inputRef}
          autoFocus
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder="Search by title, author, or a phrase…"
          aria-label="Search books"
          className={cn(
            'w-full rounded-2xl border border-border bg-(--color-card) py-3.5 pl-12 pr-4 text-base outline-none',
            'text-(--color-foreground) placeholder:text-muted-foreground',
            'focus:border-(--color-primary)/50',
            'transition-colors',
          )}
        />
      </div>

      {trimmed && (
        <p className="mt-5 text-sm text-muted-foreground" role="status" aria-live="polite">
          <span className="font-medium text-(--color-foreground)">{matches.length}</span>
          {matches.length === 1 ? ' match' : ' matches'} for “{trimmed}”
        </p>
      )}

      {!trimmed ? (
        <p className="mt-16 text-center font-serif text-xl text-muted-foreground">
          Begin typing to summon the volumes that match.
        </p>
      ) : matches.length === 0 ? (
        <p className="mt-16 text-center font-serif text-xl text-muted-foreground">
          Nothing found in the stacks for “{trimmed}”.
        </p>
      ) : (
        <motion.ul
          key={trimmed}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: reduce ? 0 : 0.06 } },
          }}
          className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        >
          {matches.map(match => (
            <SearchResultCard key={match.book.id} match={match} query={trimmed} />
          ))}
        </motion.ul>
      )}
    </div>
  )
}
