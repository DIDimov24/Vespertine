'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import type { Book } from '@/features/books';

const MOODS = [
  {
    label: 'For a rainy afternoon',
    genres: ['Fiction'],
    bg: 'rgba(30,45,70,0.85)',
  },
  {
    label: 'Books that argue with each other',
    genres: ['Philosophy'],
    bg: 'rgba(60,35,15,0.85)',
  },
  {
    label: 'Lives larger than fiction',
    genres: ['Biography & Autobiography'],
    bg: 'rgba(20,50,35,0.85)',
  },
  {
    label: 'When the world feels too large',
    genres: ['History'],
    bg: 'rgba(50,20,40,0.85)',
  },
];

export function MoodStrip({ books }: { books: Book[] }) {
  return (
    <section className="px-8 md:px-16 pb-28">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="font-serif text-3xl font-medium text-(--color-foreground) mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 80, damping: 20 }}
        >
          Browse by mood
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOODS.map((mood, i) => {
            const moodBooks = books.slice(i * 3, i * 3 + 3);

            return (
              <motion.div
                key={mood.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  type: 'spring',
                  stiffness: 80,
                  damping: 20,
                  delay: i * 0.08,
                }}
              >
                <Link href={`/library?g=${encodeURIComponent(mood.genres.join(','))}`}>
                  <motion.div
                    className="relative h-52 rounded-2xl overflow-hidden border border-border/40 cursor-pointer"
                    style={{ background: mood.bg }}
                    whileHover={{
                      scale: 1.02,
                      borderColor: 'rgba(var(--color-primary), 0.5)',
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  >
                    <div className="absolute bottom-4 right-4 flex gap-1.5 opacity-40 group-hover:opacity-70">
                      {moodBooks.map(b => (
                        <div
                          key={b.id}
                          className="relative w-6 h-20 rounded-sm overflow-hidden bg-muted"
                        >
                          {b.volumeInfo.imageLinks.thumbnail && (
                            <Image
                              src={b.volumeInfo.imageLinks.thumbnail}
                              alt=""
                              fill
                              sizes="24px"
                              className="object-cover"
                            />
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />

                    <p className="absolute top-5 left-5 font-serif text-lg leading-snug text-white/90 max-w-45">
                      {mood.label}
                    </p>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
