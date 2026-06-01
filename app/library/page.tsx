"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookRow, BOOKS } from '@/features/books'
import { Stars } from '@/features/library'

const PAGE_SIZE = 40

function splitRows(books: typeof BOOKS, count: number) {
  const visible = books.slice(0, count)
  const rowSize = Math.ceil(visible.length / 4)
  return [
    visible.slice(0, rowSize),
    visible.slice(rowSize, rowSize * 2),
    visible.slice(rowSize * 2, rowSize * 3),
    visible.slice(rowSize * 3),
  ]
}

export default function Library() {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const rows = splitRows(BOOKS, visibleCount)
  const SPEEDS = [-38, 32, -45, 28]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen flex flex-col"
      style={{ background: 'var(--color-background)' }}
    >
      <div className="pt-28 pb-10 px-8 md:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.1 }}
        >
          <span className="text-xs font-medium tracking-[0.18em] uppercase text-muted-foreground block mb-3">
            {BOOKS.length} volumes
          </span>
          <h1 className="font-serif text-6xl md:text-7xl font-medium tracking-tight text-(--color-foreground) leading-none">
            The Library
          </h1>
        </motion.div>
      </div>

      <div
        className="relative flex-1 py-8"
        style={{ background: 'oklch(0.07 0.012 260)' }}
      >
        <Stars />

        <div className="space-y-2">
          {rows.map((rowBooks, i) => (
            rowBooks.length > 0 && (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: SPEEDS[i] > 0 ? -60 : 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 60, damping: 18, delay: 0.15 + i * 0.1 }}
              >
                <BookRow
                  books={rowBooks}
                  speed={SPEEDS[i]}
                  size={i % 2 === 0 ? 'md' : 'sm'}
                />
              </motion.div>
            )
          ))}
        </div>

        {visibleCount < BOOKS.length && (
          <motion.div
            className="flex justify-center pt-12 pb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <button
              onClick={() => setVisibleCount(c => Math.min(c + 20, BOOKS.length))}
              className="group relative px-8 py-3 rounded-xl text-sm font-medium overflow-hidden
                border border-border/60
                text-(--color-foreground)
                hover:border-(--color-primary)/50
                transition-colors duration-200"
            >
              <span className="relative z-10">
                Show more · {BOOKS.length - visibleCount} remaining
              </span>
              <motion.div
                className="absolute inset-0 bg-(--color-primary)/8"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                style={{ transformOrigin: 'left' }}
              />
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
