"use client"

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import type { Book } from '@/shared/lib/mock-books'
import { rememberCover } from '@/shared/lib/shared-cover'

/** Deterministic warm earthy colour for spines whose cover hue isn't known. */
function spineColor(book: Book): string {
  if (book.dominantColor) return book.dominantColor
  let hash = 0
  const title = book.volumeInfo.title
  for (let i = 0; i < title.length; i++) hash = (hash * 31 + title.charCodeAt(i)) >>> 0
  const hue = 18 + (hash % 40)
  const sat = 28 + (hash % 18)
  const light = 22 + (hash % 12)
  return `hsl(${hue} ${sat}% ${light}%)`
}

export function BookSpine({ book }: { book: Book }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLAnchorElement>(null)
  // Thickness hints at length.
  const width = 32 + Math.min(46, Math.round(book.volumeInfo.pageCount / 18))
  const background = spineColor(book)

  const handoff = () => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    rememberCover(book.id, { top: r.top, left: r.left, width: r.width, height: r.height })
  }

  return (
    <motion.div whileHover={reduce ? undefined : { y: -10 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }}>
      <Link
        ref={ref}
        href={`/book/${book.id}`}
        onClick={handoff}
        title={`${book.volumeInfo.title} — ${book.volumeInfo.authors.join(', ')}`}
        className="group relative flex h-60 items-center justify-center overflow-hidden rounded-sm shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-(--color-ring) focus-visible:ring-offset-2 focus-visible:ring-offset-(--color-background)"
        style={{ width, background }}
      >
        {/* Spine sheen + edges */}
        <span className="pointer-events-none absolute inset-y-0 left-0 w-px bg-white/25" aria-hidden />
        <span className="pointer-events-none absolute inset-y-0 right-0 w-px bg-black/30" aria-hidden />
        <span
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)' }}
          aria-hidden
        />
        <span
          className="px-1 font-serif text-[11px] leading-tight text-white/90"
          style={{
            writingMode: 'vertical-rl',
            textOrientation: 'mixed',
            transform: 'rotate(180deg)',
            maxHeight: '90%',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {book.volumeInfo.title}
          <span className="text-white/55"> · {book.volumeInfo.authors[0]}</span>
        </span>
      </Link>
    </motion.div>
  )
}
