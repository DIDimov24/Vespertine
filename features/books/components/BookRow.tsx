"use client"

import { useRef, useEffect, useCallback } from 'react'
import { motion, useMotionValue, useSpring, animate } from 'framer-motion'
import type { Book } from '@/shared/lib/mock-books'
import { BookCard } from './BookCard'

type BookRowProps = {
  books: Book[]
  speed?: number
  size?: 'sm' | 'md'
}

const CARD_GAP = 20

export function BookRow({ books, speed = -40, size = 'md' }: BookRowProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 80, damping: 20 })
  const animRef = useRef<ReturnType<typeof animate> | null>(null)

  const trackWidth = useCallback(() => {
    const el = trackRef.current
    if (!el) return 0
    return el.scrollWidth / 2
  }, [])

  const startAutoScroll = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const tw = trackWidth()
    if (tw === 0) return

    const currentX = x.get()
    const normalised = ((currentX % -tw) - tw) % -tw

    const pixelsRemaining = speed < 0
      ? (normalised < 0 ? Math.abs(normalised) : tw)
      : tw - Math.abs(normalised)

    const duration = Math.abs(pixelsRemaining / speed)

    animRef.current = animate(x, speed < 0 ? normalised - tw : normalised + tw, {
      duration,
      ease: 'linear',
      onComplete: () => {
        x.set(speed < 0 ? 0 : -tw)
        startAutoScroll()
      },
    })
  }, [speed, trackWidth, x])

  const stopAutoScroll = useCallback(() => {
    animRef.current?.stop()
    animRef.current = null
  }, [])

  useEffect(() => {
    const id = requestAnimationFrame(() => startAutoScroll())
    return () => {
      cancelAnimationFrame(id)
      stopAutoScroll()
    }
  }, [startAutoScroll, stopAutoScroll])

  useEffect(() => {
    return x.on('change', v => {
      const tw = trackWidth()
      if (tw === 0) return
      if (v < -tw) x.set(v + tw)
      if (v > 0) x.set(v - tw)
    })
  }, [x, trackWidth])

  const doubled = [...books, ...books]

  return (
    <div
      className="overflow-hidden"
      onMouseEnter={stopAutoScroll}
      onMouseLeave={startAutoScroll}
    >
      <motion.div
        ref={trackRef}
        style={{
          x: springX,
          display: 'flex',
          gap: CARD_GAP,
          paddingInline: CARD_GAP,
          paddingBlock: 24,
          width: 'max-content',
          userSelect: 'none',
        }}
      >
        {doubled.map((book, i) => (
          <BookCard key={`${book.id}-${i}`} book={book} size={size} />
        ))}
      </motion.div>
    </div>
  )
}
