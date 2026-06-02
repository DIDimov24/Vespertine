"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'
import { Shuffle } from 'lucide-react'
import type { Book } from '@/shared/lib/mock-books'
import { cn } from '@/shared/lib/utils'

/** Picks a random book from the current results with a small shuffle animation. */
export function SurpriseButton({ books }: { books: Book[] }) {
  const router = useRouter()
  const reduce = useReducedMotion()
  const [spinning, setSpinning] = useState(false)

  const pick = () => {
    if (books.length === 0 || spinning) return
    const target = books[Math.floor(Math.random() * books.length)]
    if (reduce) {
      router.push(`/book/${target.id}`)
      return
    }
    setSpinning(true)
    window.setTimeout(() => router.push(`/book/${target.id}`), 550)
  }

  return (
    <button
      type="button"
      onClick={pick}
      disabled={books.length === 0}
      className={cn(
        'flex items-center gap-1.5 rounded-xl border border-(--color-primary)/40 bg-(--color-primary)/10 px-3 py-1.5 text-sm font-medium text-(--color-foreground) transition-colors',
        'hover:border-(--color-primary)/70 disabled:opacity-40',
      )}
    >
      <motion.span
        animate={spinning ? { rotate: 360 } : { rotate: 0 }}
        transition={spinning ? { duration: 0.55, ease: 'easeInOut' } : { duration: 0 }}
        className="inline-flex"
      >
        <Shuffle size={15} aria-hidden />
      </motion.span>
      Surprise me
    </button>
  )
}
