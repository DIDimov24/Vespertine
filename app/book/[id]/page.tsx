"use client"

import { useEffect, useCallback, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react'
import {
  BOOKS,
  Book3D,
  CoverFlip,
  PageTurnOverlay,
  TallyRail,
  PraiseCard,
  useDominantColor,
} from '@/features/books'
import type { Book } from '@/features/books'
import { lastAmbient, rememberAmbient } from '@/shared/lib/ambient'

export default function BookDetail() {
  const params = useParams<{ id: string }>()
  const id = params?.id
  const router = useRouter()
  const reduce = useReducedMotion()
  const book = BOOKS.find(b => b.id === id)
  const idx = BOOKS.findIndex(b => b.id === id)
  const prevBook = idx > 0 ? BOOKS[idx - 1] : null
  const nextBook = idx < BOOKS.length - 1 ? BOOKS[idx + 1] : null

  const color = useDominantColor(book?.volumeInfo.imageLinks.thumbnail)
  const [turn, setTurn] = useState<{ dir: 'next' | 'prev' } | null>(null)

  // Derived during render: prefer the freshly sampled hue, fall back to this
  // book's known hue, then the previous book's so the ambient background
  // crossfades smoothly across navigation instead of flashing.
  const bgColor = color?.hex ?? book?.dominantColor ?? lastAmbient()

  useEffect(() => {
    if (bgColor) rememberAmbient(bgColor)
  }, [bgColor])

  const goToBook = useCallback(
    (target: Book | null, dir: 'next' | 'prev') => {
      if (!target) return
      if (reduce) {
        router.push(`/book/${target.id}`)
        return
      }
      setTurn({ dir })
      window.setTimeout(() => router.push(`/book/${target.id}`), 300)
    },
    [reduce, router],
  )

  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') router.push('/library')
    if (e.key === 'ArrowLeft') goToBook(prevBook, 'prev')
    if (e.key === 'ArrowRight') goToBook(nextBook, 'next')
  }, [router, prevBook, nextBook, goToBook])

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  if (!book) {
    return (
      <div className="pt-28 px-8 text-(--color-foreground)">
        <h1 className="font-serif text-4xl">Book not found</h1>
        <Link href="/library" className="text-muted-foreground mt-4 block hover:underline">
          ← Back to library
        </Link>
      </div>
    )
  }

  const { volumeInfo, praise, authorBio } = book
  const textIsDark = color?.isDark === false
  const fgColor = textIsDark ? 'rgba(10,5,2,0.95)' : 'rgba(245,240,228,0.95)'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      style={{
        '--detail-bg': bgColor ?? 'var(--color-background)',
        '--detail-fg': fgColor,
      } as React.CSSProperties}
    >
      <AnimatePresence>
        {turn && (
          <PageTurnOverlay direction={turn.dir} color={bgColor ?? '#1b1b1b'} />
        )}
      </AnimatePresence>

      <AnimatePresence mode="popLayout">
        {(prevBook || nextBook) && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-20 left-0 right-0 z-40 flex justify-between px-6 pointer-events-none"
          >
            {prevBook ? (
              <motion.button
                className="pointer-events-auto flex items-center gap-2 text-xs text-muted-foreground hover:text-(--color-foreground) transition-colors"
                onClick={() => goToBook(prevBook, 'prev')}
                whileHover={{ x: -3 }}
              >
                <ChevronLeft size={14} />
                {prevBook.volumeInfo.title.slice(0, 30)}
              </motion.button>
            ) : <div />}
            {nextBook ? (
              <motion.button
                className="pointer-events-auto flex items-center gap-2 text-xs text-muted-foreground hover:text-(--color-foreground) transition-colors"
                onClick={() => goToBook(nextBook, 'next')}
                whileHover={{ x: 3 }}
              >
                {nextBook.volumeInfo.title.slice(0, 30)}
                <ChevronRight size={14} />
              </motion.button>
            ) : <div />}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="relative min-h-screen flex flex-col"
        animate={{ backgroundColor: bgColor ?? 'rgba(0,0,0,0)' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{ backgroundColor: 'var(--color-background)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 80% 80% at 70% 50%, transparent 40%, rgba(0,0,0,0.35) 100%)',
          }}
        />

        <div className="relative z-10 flex items-center min-h-screen px-6 md:px-16 pt-28 pb-16">
          <div className="hidden lg:flex flex-col items-center gap-4 mr-8 self-stretch justify-between py-8">
            <button
              onClick={() => router.push('/library')}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              style={{ color: fgColor }}
              aria-label="Back to library"
            >
              <ArrowLeft size={18} />
            </button>
            <TallyRail />
            <span
              className="text-xs font-mono opacity-40 rotate-180 tracking-widest"
              style={{ writingMode: 'vertical-rl', color: fgColor }}
            >
              ?
            </span>
          </div>

          <CoverFlip id={book.id} className="shrink-0 flex items-center justify-center">
            <Book3D
              cover={volumeInfo.imageLinks.thumbnail}
              title={volumeInfo.title}
              author={volumeInfo.authors[0]}
              dominantColor={bgColor ?? book.dominantColor}
              size="lg"
              rotationY={-18}
              rotationX={4}
              interactive
              rimLight
            />
          </CoverFlip>

          <motion.div
            className="flex-1 ml-12 md:ml-20 space-y-6 max-w-xl"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.12 }}
            style={{ color: fgColor }}
          >
            <div>
              <span className="text-xs font-medium tracking-[0.18em] uppercase opacity-60 block mb-4">
                {volumeInfo.categories[0]} · {volumeInfo.publishedDate.slice(0, 4)}
              </span>
              <h1 className="font-serif text-5xl md:text-6xl font-medium leading-[1.05] tracking-tight mb-3 text-balance">
                {volumeInfo.title}
              </h1>
              <p className="font-serif italic text-xl opacity-70">
                {volumeInfo.authors.join(', ')}
              </p>
            </div>

            <div className="w-12 h-px" style={{ background: `${fgColor}60` }} />

            <p className="leading-relaxed opacity-75 text-[15px] text-balance">
              {volumeInfo.description.slice(0, 360)}
              {volumeInfo.description.length > 360 ? '…' : ''}
            </p>

            <div className="flex items-center gap-3 flex-wrap pt-1">
              <button
                className="px-6 py-3 rounded-xl text-sm font-medium transition-all duration-200"
                style={{ background: fgColor, color: bgColor ?? '#0d0f14' }}
              >
                Add to Library
              </button>
              <button
                className="px-6 py-3 rounded-xl text-sm font-medium border transition-all duration-200 hover:bg-white/10"
                style={{ borderColor: `${fgColor}40`, color: fgColor }}
              >
                Preorder
              </button>
            </div>

            <p className="text-xs opacity-40">{volumeInfo.pageCount} pages</p>
          </motion.div>
        </div>
      </motion.div>

      {(authorBio || (praise && praise.length > 0)) && (
        <motion.div
          className="relative px-6 md:px-16 py-20 space-y-16"
          animate={{ backgroundColor: bgColor ? `${bgColor}cc` : 'rgba(0,0,0,0)' }}
          transition={{ duration: 0.5 }}
          style={{
            background: bgColor
              ? `linear-gradient(to bottom, ${bgColor}cc, ${bgColor}88)`
              : 'var(--color-background)',
          }}
        >
          {authorBio && (
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 80, damping: 18 }}
              className="max-w-2xl"
              style={{ color: fgColor }}
            >
              <h2 className="font-serif text-2xl font-medium mb-5 opacity-90">About the Author</h2>
              <p className="leading-relaxed opacity-70">{authorBio}</p>
            </motion.section>
          )}

          {praise && praise.length > 0 && (
            <section style={{ color: fgColor }}>
              <motion.div
                className="flex items-center gap-4 mb-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <div className="text-3xl opacity-30 font-serif">&quot;</div>
                <h2 className="font-serif text-2xl font-medium opacity-90">Praise</h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl">
                {praise.map((p, i) => (
                  <PraiseCard key={i} {...p} />
                ))}
              </div>
            </section>
          )}
        </motion.div>
      )}
    </motion.div>
  )
}
