'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import {
  Book3D,
  CoverFlip,
  TallyRail,
  PraiseCard,
  useDominantColor,
} from '@/features/books';
import type { Book } from '@/features/books';
import { lastAmbient, rememberAmbient } from '../lib/ambient';
import { BookActions } from './BookActions';
import { BookComments } from './BookComments';
import { AddToCartButton } from '@/features/commerce';

type UserBookData = {
  isFavorited: boolean;
  status: 'want_to_read' | 'reading' | 'finished' | null;
  rating: number | null;
  currentPage: number | null;
};

type Comment = {
  id: string;
  body: string;
  created_at: string;
  profiles: { username: string } | null;
};

export function BookDetail({
  book,
  userId,
  userBookData,
  initialComments,
  communityRating,
}: {
  book: Book;
  userId: string | null;
  userBookData: UserBookData | null;
  initialComments: Comment[];
  communityRating: number | null;
}) {
  const router = useRouter();

  const color = useDominantColor(book.volumeInfo.imageLinks.thumbnail);
  const bgColor = color?.hex ?? book.dominantColor ?? lastAmbient();

  useEffect(() => {
    if (bgColor) rememberAmbient(bgColor);
  }, [bgColor]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') router.push('/library');
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [router]);

  const { volumeInfo, praise, authorBio } = book;
  const textIsDark = color?.isDark === false;
  const fgColor = textIsDark ? 'rgba(10,5,2,0.95)' : 'rgba(245,240,228,0.95)';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      style={
        {
          '--detail-bg': bgColor ?? 'var(--color-background)',
          '--detail-fg': fgColor,
        } as React.CSSProperties
      }
    >
      <motion.div
        className="relative min-h-screen flex flex-col"
        animate={{ backgroundColor: bgColor ?? 'rgba(0,0,0,0)' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{ backgroundColor: 'var(--color-background)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 80% at 70% 50%, transparent 40%, rgba(0,0,0,0.35) 100%)',
          }}
        />

        <div className="relative z-10 flex items-center min-h-screen px-6 md:px-16 pt-28 pb-16">
          <div className="hidden lg:flex flex-col items-center gap-4 mr-8 self-stretch justify-between py-8">
            <button
              onClick={() => router.back()}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              style={{ color: fgColor }}
              aria-label="Go back"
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
                {[volumeInfo.categories[0], volumeInfo.publishedDate.slice(0, 4)]
                  .filter(Boolean)
                  .join(' · ')}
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

            {(book.googleRating != null || communityRating != null) && (
              <p className="text-sm opacity-60 flex items-center gap-3">
                {book.googleRating != null && (
                  <span>★ {book.googleRating.toFixed(1)} · Google Books</span>
                )}
                {book.googleRating != null && communityRating != null && (
                  <span className="opacity-40">|</span>
                )}
                {communityRating != null && (
                  <span>★ {communityRating.toFixed(1)} · Vespertine community</span>
                )}
              </p>
            )}

            <p className="text-xs opacity-40">{volumeInfo.pageCount} pages</p>

            <BookActions
              bookId={book.id}
              userId={userId}
              initial={userBookData}
              fgColor={fgColor}
              pageCount={volumeInfo.pageCount ?? 0}
            />

            <AddToCartButton bookId={book.id} price={book.price} />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="relative px-6 md:px-16 py-16"
        animate={{ backgroundColor: bgColor ? `${bgColor}99` : 'rgba(0,0,0,0)' }}
        transition={{ duration: 0.5 }}
        style={{
          background: bgColor
            ? `linear-gradient(to bottom, ${bgColor}88, ${bgColor}66)`
            : 'var(--color-background)',
        }}
      >
        <BookComments
          bookId={book.id}
          userId={userId}
          initialComments={initialComments}
          fgColor={fgColor}
        />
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
              <h2 className="font-serif text-2xl font-medium mb-5 opacity-90">
                About the Author
              </h2>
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
  );
}
