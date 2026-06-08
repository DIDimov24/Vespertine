"use client"

import { useEffect, useRef, useState, useTransition } from 'react'
import { parseAsString, useQueryState } from 'nuqs'
import { motion, useReducedMotion } from 'framer-motion'
import { Search } from 'lucide-react'
import type { Book } from '@/shared/lib/types'
import { cn } from '@/shared/lib/utils'
import { SearchResultCard } from './SearchResultCard'

export function SearchResults({
  initialQuery,
  books,
}: {
  initialQuery: string
  books: Book[]
}) {
  const reduce = useReducedMotion()
  const [isPending, startTransition] = useTransition()

  const [, setUrlQuery] = useQueryState(
    'q',
    parseAsString
      .withDefault(initialQuery)
      .withOptions({ history: 'replace', scroll: false, shallow: false }),
  )
  const [value, setValue] = useState(initialQuery)
  const [focused, setFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    if (value === initialQuery) return
    const t = setTimeout(() => {
      startTransition(() => {
        setUrlQuery(value.trim() ? value : null)
      })
    }, 220)
    return () => clearTimeout(t)
  }, [value, initialQuery, setUrlQuery])

  const [prevInitial, setPrevInitial] = useState(initialQuery)
  if (initialQuery !== prevInitial) {
    setPrevInitial(initialQuery)
    if (!focused) setValue(initialQuery)
  }

  const trimmed = value.trim()

  return (
    <div className="mx-auto w-full max-w-6xl px-8 pb-24 pt-28 md:px-16">
      <h1 className="font-serif text-4xl font-medium tracking-tight text-(--color-foreground) md:text-5xl">
        Search the stacks
      </h1>

      <div className="relative mt-6 max-w-xl">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <input
          ref={inputRef}
          value={value}
          onChange={e => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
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

      {trimmed && !isPending && (
        <p className="mt-5 text-sm text-muted-foreground" role="status" aria-live="polite">
          <span className="font-medium text-(--color-foreground)">{books.length}</span>
          {books.length === 1 ? ' match' : ' matches'} for &ldquo;{trimmed}&rdquo;
        </p>
      )}

      {!trimmed ? (
        <p className="mt-16 text-center font-serif text-xl text-muted-foreground">
          Begin typing to summon the volumes that match.
        </p>
      ) : isPending ? (
        <p className="mt-16 text-center font-serif text-xl text-muted-foreground animate-pulse">
          Searching the stacks…
        </p>
      ) : books.length === 0 ? (
        <p className="mt-16 text-center font-serif text-xl text-muted-foreground">
          Nothing found in the stacks for &ldquo;{trimmed}&rdquo;.
        </p>
      ) : (
        <motion.ul
          key={initialQuery}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: reduce ? 0 : 0.06 } },
          }}
          className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        >
          {books.map((book, i) => (
            <SearchResultCard key={book.id} book={book} priority={i < 5} />
          ))}
        </motion.ul>
      )}
    </div>
  )
}
