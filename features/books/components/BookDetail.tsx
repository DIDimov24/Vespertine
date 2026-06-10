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
import { adaptiveTextColor } from '@/shared/lib/adaptive-color';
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

  const color = useDominantColor(book.volumeInfo.imageLinks.thumbnail, book.dominantColor);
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
  const fgColor = adaptiveTextColor(bgColor);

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
        className="relative min-h-screen"
        animate={{ backgroundColor: bgColor ?? 'rgba(0,0,0,0)' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{ backgroundColor: 'var(--color-background)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 80% at 50% 30%, transparent 40%, rgba(0,0,0,0.35) 100%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.28) 100%)',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 pt-28 pb-24">
          <button
            onClick={() => router.back()}
            className="lg:hidden mb-8 -ml-2 p-2 rounded-lg hover:bg-white/10 transition-colors"
            style={{ color: fgColor }}
            aria-label="Go back"
          >
            <ArrowLeft size={18} />
          </button>

          <div className="flex flex-col lg:flex-row lg:items-start">
            <div className="hidden lg:flex flex-col items-center gap-4 sticky top-32 self-start mr-10">
              <button
                onClick={() => router.back()}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                style={{ color: fgColor }}
                aria-label="Go back"
              >
                <ArrowLeft size={18} />
              </button>
              <TallyRail className="mt-20" />
            </div>

            <div className="self-center lg:self-start lg:sticky lg:top-40 shrink-0 mb-12 lg:mb-0">
              <CoverFlip id={book.id} className="flex items-center justify-center">
                <div className="hidden lg:block">
                  <Book3D
                    cover={volumeInfo.imageLinks.thumbnail}
                    title={volumeInfo.title}
                    author={volumeInfo.authors[0]}
                    dominantColor={bgColor ?? book.dominantColor}
                    size="lg"
                    pageCount={volumeInfo.pageCount}
                    rotationY={-26}
                    rotationX={4}
                    trackWindow
                    rimLight
                    glare
                    openable
                    priority
                    blurb={volumeInfo.description}
                  />
                </div>
                <div className="lg:hidden">
                  <Book3D
                    cover={volumeInfo.imageLinks.thumbnail}
                    title={volumeInfo.title}
                    author={volumeInfo.authors[0]}
                    dominantColor={bgColor ?? book.dominantColor}
                    size="md"
                    pageCount={volumeInfo.pageCount}
                    rotationY={-14}
                    rotationX={3}
                    rimLight
                    glare
                    openable
                    priority
                    blurb={volumeInfo.description}
                  />
                </div>
              </CoverFlip>
            </div>

            <motion.div
              className="flex-1 lg:ml-16 max-w-2xl space-y-6"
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
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.05] tracking-tight mb-3 text-balance">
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

              <div className="pt-12">
                <BookComments
                  bookId={book.id}
                  userId={userId}
                  initialComments={initialComments}
                  fgColor={fgColor}
                />
              </div>

              {authorBio && (
                <motion.section
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 80, damping: 18 }}
                  className="pt-12"
                >
                  <h2 className="font-serif text-2xl font-medium mb-5 opacity-90">
                    About the Author
                  </h2>
                  <p className="leading-relaxed opacity-70">{authorBio}</p>
                </motion.section>
              )}

              {praise && praise.length > 0 && (
                <section className="pt-12">
                  <motion.div
                    className="flex items-center gap-4 mb-8"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                  >
                    <div className="text-3xl opacity-30 font-serif">&quot;</div>
                    <h2 className="font-serif text-2xl font-medium opacity-90">Praise</h2>
                  </motion.div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {praise.map((p, i) => (
                      <PraiseCard key={i} {...p} />
                    ))}
                  </div>
                </section>
              )}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
