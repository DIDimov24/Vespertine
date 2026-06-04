"use client"

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { Star } from 'lucide-react'
import type { Book } from '@/shared/lib/types'
import { formatReadingTime, readingTimeMinutes } from '@/shared/lib/book-facets'
import { rememberCover } from '@/shared/lib/shared-cover'

const FALLBACK_COLOR = '#3a2a1c'

export function BookGridCard({ book }: { book: Book }) {
  const { volumeInfo } = book
  const ref = useRef<HTMLAnchorElement>(null)
  const coverRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  const handoffCover = () => {
    const el = coverRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    rememberCover(book.id, { top: r.top, left: r.left, width: r.width, height: r.height })
  }

  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, { stiffness: 260, damping: 18 })
  const springY = useSpring(rotateY, { stiffness: 260, damping: 18 })

  const handleMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const dx = (e.clientX - rect.left - rect.width / 2) / rect.width
    const dy = (e.clientY - rect.top - rect.height / 2) / rect.height
    rotateY.set(dx * 16)
    rotateX.set(-dy * 16)
  }

  const reset = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  const glow = book.dominantColor ?? FALLBACK_COLOR

  return (
    <Link
      ref={ref}
      href={`/book/${book.id}`}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onClick={handoffCover}
      className="group block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-(--color-ring) focus-visible:ring-offset-2 focus-visible:ring-offset-(--color-background)"
      style={{ perspective: 900 }}
    >
      <motion.div
        ref={coverRef}
        className="relative aspect-[2/3] overflow-hidden rounded-xl border border-border/40 bg-(--color-muted) shadow-md"
        style={reduce ? undefined : { rotateX: springX, rotateY: springY, transformStyle: 'preserve-3d' }}
        whileHover={reduce ? undefined : { y: -6, scale: 1.03 }}
        transition={{ type: 'spring', stiffness: 280, damping: 20 }}
      >
        {volumeInfo.imageLinks.thumbnail ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={volumeInfo.imageLinks.thumbnail}
              alt={`Cover of ${volumeInfo.title}`}
              loading="lazy"
              className="h-full w-full object-cover"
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
          </>
        ) : (
          <div
            className="flex h-full w-full items-center justify-center p-3 text-center font-serif text-[13px] leading-snug text-white/90"
            style={{ background: glow }}
          >
            {volumeInfo.title}
          </div>
        )}

        {/* Bottom scrim for legibility of the rating chip */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent" />

        {book.googleRating != null && (
          <div className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-black/40 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
            <Star size={11} className="fill-amber-300 text-amber-300" aria-hidden />
            {book.googleRating.toFixed(1)}
          </div>
        )}
      </motion.div>

      <div className="mt-2.5 px-0.5">
        <h3 className="line-clamp-2 font-serif text-sm font-medium leading-snug text-(--color-foreground) group-hover:text-(--color-primary)">
          {volumeInfo.title}
        </h3>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">
          {volumeInfo.authors.join(', ')}
        </p>
        <p className="mt-0.5 text-[11px] text-muted-foreground/80">
          {formatReadingTime(readingTimeMinutes(book))} read
        </p>
      </div>
    </Link>
  )
}
