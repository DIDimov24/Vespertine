"use client"

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, BookOpen } from 'lucide-react'
import { Book3D, FEATURED_BOOK, useDominantColor } from '@/features/books'
import { cn } from '@/shared/lib/utils'

export function FeaturedHero() {
  const book = FEATURED_BOOK
  const { volumeInfo } = book
  const color = useDominantColor(volumeInfo.imageLinks.thumbnail)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const idleY = useMotionValue(-25)
  const springIdleY = useSpring(idleY, { stiffness: 50, damping: 10 })

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mouseRotY = useTransform(rawX, [-1, 1], [-50, 0])
  const mouseRotX = useTransform(rawY, [-1, 1], [12, -5])
  const springMouseY = useSpring(mouseRotY, { stiffness: 80, damping: 16 })
  const springMouseX = useSpring(mouseRotX, { stiffness: 80, damping: 16 })

  useEffect(() => {
    if (isHovered) return
    let frame = 0
    let raf: number
    const animate = () => {
      frame += 0.008
      idleY.set(-25 + Math.sin(frame) * 9)
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [isHovered, idleY])

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    rawX.set(((e.clientX - rect.left) / rect.width) * 2 - 1)
    rawY.set(((e.clientY - rect.top) / rect.height) * 2 - 1)
  }

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center px-8 md:px-16 lg:px-24 overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false)
        rawX.set(0)
        rawY.set(0)
      }}
    >
      {color && (
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-700"
          style={{
            background: `radial-gradient(ellipse 55% 65% at 28% 50%, ${color.hex}20 0%, transparent 65%)`,
          }}
        />
      )}

      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(var(--color-foreground) 1px, transparent 1px),
            linear-gradient(90deg, var(--color-foreground) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-16 pt-28 pb-16">
        <motion.div
          className="flex justify-center lg:justify-end"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.2 }}
        >
          <Book3D
            cover={volumeInfo.imageLinks.thumbnail}
            title={volumeInfo.title}
            author={volumeInfo.authors[0]}
            dominantColor={color?.hex}
            size="xl"
            overrideRotateY={isHovered ? springMouseY : springIdleY}
            overrideRotateX={isHovered ? springMouseX : undefined}
            rotationX={5}
            layoutId={`book-${book.id}`}
          />
        </motion.div>

        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.35 }}
        >
          <span className="text-xs font-medium tracking-[0.18em] uppercase text-[var(--color-muted-foreground)]">
            Book of the Week
          </span>

          <div>
            <h1 className="font-serif text-5xl md:text-6xl font-medium leading-[1.05] tracking-tight text-[var(--color-foreground)] mb-3 text-balance">
              {volumeInfo.title}
            </h1>
            <p className="font-serif italic text-xl text-[var(--color-muted-foreground)]">
              {volumeInfo.authors.join(', ')}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-px bg-[var(--color-primary)]/60" />
            <span className="text-xs text-[var(--color-muted-foreground)]">
              {volumeInfo.publishedDate.slice(0, 4)} · {volumeInfo.categories[0]}
            </span>
          </div>

          <p className="text-[var(--color-muted-foreground)] leading-relaxed max-w-md text-balance text-[15px]">
            {volumeInfo.description.slice(0, 240)}…
          </p>

          <div className="flex items-center gap-4 pt-2">
            <Link
              href={`/book/${book.id}`}
              className={cn(
                'inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium',
                'bg-[var(--color-primary)] text-[var(--color-primary-foreground)]',
                'hover:opacity-90 transition-opacity'
              )}
            >
              <BookOpen size={15} />
              Explore book
            </Link>
            <Link
              href="/library"
              className={cn(
                'inline-flex items-center gap-2 text-sm',
                'text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]',
                'transition-colors'
              )}
            >
              Browse library <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
