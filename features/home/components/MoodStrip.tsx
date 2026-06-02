"use client"

import Link from 'next/link'
import { motion } from 'framer-motion'
import { BOOKS } from '@/features/books'

const MOODS = [
  {
    label: 'For a rainy afternoon',
    ids: ['book-3', 'book-8', 'book-56'],
    moods: ['Cozy', 'Melancholy', 'Meditative'],
    bg: 'rgba(30,45,70,0.85)',
  },
  {
    label: 'Books that argue with each other',
    ids: ['book-10', 'book-39', 'book-33'],
    moods: ['Cerebral'],
    bg: 'rgba(60,35,15,0.85)',
  },
  {
    label: 'Quietly subversive',
    ids: ['book-7', 'book-20', 'book-45'],
    moods: ['Unsettling', 'Cerebral'],
    bg: 'rgba(20,50,35,0.85)',
  },
  {
    label: 'When the world feels too large',
    ids: ['book-14', 'book-22', 'book-50'],
    moods: ['Meditative', 'Epic'],
    bg: 'rgba(50,20,40,0.85)',
  },
]

export function MoodStrip() {
  return (
    <section className="px-8 md:px-16 pb-28">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="font-serif text-3xl font-medium text-[var(--color-foreground)] mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 80, damping: 20 }}
        >
          Browse by mood
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOODS.map((mood, i) => {
            const moodBooks = mood.ids
              .map(id => BOOKS.find(b => b.id === id))
              .filter((b): b is NonNullable<typeof b> => Boolean(b))

            return (
              <motion.div
                key={mood.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 80, damping: 20, delay: i * 0.08 }}
              >
                <Link href={`/library?m=${encodeURIComponent(mood.moods.join(','))}`}>
                  <motion.div
                    className="relative h-52 rounded-2xl overflow-hidden border border-[var(--color-border)]/40 cursor-pointer"
                    style={{ background: mood.bg }}
                    whileHover={{ scale: 1.02, borderColor: 'rgba(var(--color-primary), 0.5)' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  >
                    <div className="absolute bottom-4 right-4 flex gap-1.5 opacity-40 group-hover:opacity-70">
                      {moodBooks.map(b => (
                        <div key={b.id} className="w-6 h-20 rounded-sm overflow-hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={b.volumeInfo.imageLinks.thumbnail}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                    <p className="absolute top-5 left-5 font-serif text-lg leading-snug text-white/90 max-w-[180px]">
                      {mood.label}
                    </p>
                  </motion.div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
