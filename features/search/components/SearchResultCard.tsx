"use client"

import Link from 'next/link'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { SearchMatch } from '@/shared/lib/search'
import { Highlight } from './Highlight'

const FALLBACK_COLOR = '#3a2a1c'

/**
 * A matched book that animates in like an opening book: it starts as a closed
 * cover tilted away, then fades, rises and rotates upright into place.
 */
export function SearchResultCard({ match, query }: { match: SearchMatch; query: string }) {
  const reduce = useReducedMotion()
  const { book, snippet, inTitle, inAuthor } = match
  const { volumeInfo } = book
  const glow = book.dominantColor ?? FALLBACK_COLOR

  const variants: Variants = reduce
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 28, rotateY: -20, rotateX: 8 },
        visible: {
          opacity: 1,
          y: 0,
          rotateY: 0,
          rotateX: 0,
          transition: { type: 'spring', stiffness: 90, damping: 16 },
        },
      }

  return (
    <motion.li variants={variants} style={{ perspective: 1000 }}>
      <Link
        href={`/book/${book.id}`}
        className="group flex flex-col rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-(--color-ring) focus-visible:ring-offset-2 focus-visible:ring-offset-(--color-background)"
      >
        <div
          className="relative aspect-[2/3] overflow-hidden rounded-xl border border-border/40 bg-(--color-muted) shadow-lg"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={volumeInfo.imageLinks.thumbnail}
            alt={`Cover of ${volumeInfo.title}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            onError={e => {
              const img = e.currentTarget
              img.style.display = 'none'
              const parent = img.parentElement
              if (parent) {
                parent.style.background = glow
                parent.style.display = 'flex'
                parent.style.alignItems = 'center'
                parent.style.justifyContent = 'center'
                parent.style.padding = '12px'
                const span = document.createElement('span')
                span.textContent = volumeInfo.title
                span.style.cssText =
                  'color:rgba(255,255,255,0.88);font-family:Fraunces,Georgia,serif;font-size:13px;text-align:center;line-height:1.35'
                parent.appendChild(span)
              }
            }}
          />
          {/* A thin "page edge" on the spine side to reinforce the opening-book feel */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-gradient-to-r from-black/35 to-transparent" />
        </div>

        <h3 className="mt-2.5 line-clamp-2 px-0.5 font-serif text-sm font-medium leading-snug text-(--color-foreground) group-hover:text-(--color-primary)">
          {inTitle ? <Highlight text={volumeInfo.title} query={query} /> : volumeInfo.title}
        </h3>
        <p className="mt-0.5 truncate px-0.5 text-xs text-muted-foreground">
          {inAuthor ? (
            <Highlight text={volumeInfo.authors.join(', ')} query={query} />
          ) : (
            volumeInfo.authors.join(', ')
          )}
        </p>

        {snippet && (
          <p className="mt-1.5 line-clamp-3 px-0.5 text-[11px] leading-relaxed text-muted-foreground/90">
            {snippet.before}
            <mark className="rounded bg-(--color-accent)/30 px-0.5 text-(--color-foreground)">
              {snippet.match}
            </mark>
            {snippet.after}
          </p>
        )}
      </Link>
    </motion.li>
  )
}
