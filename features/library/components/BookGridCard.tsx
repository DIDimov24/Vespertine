'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { Star } from 'lucide-react';
import type { Book } from '@/shared/lib/types';
import { formatReadingTime, readingTimeMinutes } from '../lib/book-facets';
import { rememberCover } from '@/shared/lib/shared-cover';

const FALLBACK_COLOR = '#3a2a1c';

export function BookGridCard({ book, priority = false }: { book: Book; priority?: boolean }) {
  const { volumeInfo } = book;
  const ref = useRef<HTMLAnchorElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const handoffCover = () => {
    const el = coverRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    rememberCover(book.id, { top: r.top, left: r.left, width: r.width, height: r.height });
  };

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 260, damping: 18 });
  const springY = useSpring(rotateY, { stiffness: 260, damping: 18 });

  const handleMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const dy = (e.clientY - rect.top - rect.height / 2) / rect.height;
    rotateY.set(dx * 16);
    rotateX.set(-dy * 16);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const glow = book.dominantColor ?? FALLBACK_COLOR;

  return (
    <Link
      ref={ref}
      href={`/book/${book.id}`}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onClick={handoffCover}
      className="group block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-(--color-ring) focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      style={{ perspective: 900 }}
    >
      <motion.div
        ref={coverRef}
        className="relative aspect-2/3 overflow-hidden rounded-xl border border-border/40 bg-muted shadow-md"
        style={reduce ? undefined : { rotateX: springX, rotateY: springY, transformStyle: 'preserve-3d' }}
        whileHover={reduce ? undefined : { y: -6, scale: 1.03 }}
        transition={{ type: 'spring', stiffness: 280, damping: 20 }}
      >
        {volumeInfo.imageLinks.thumbnail && !imgError ? (
          <Image
            src={volumeInfo.imageLinks.thumbnail}
            alt={`Cover of ${volumeInfo.title}`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
            className="object-cover"
            priority={priority}
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center p-3 text-center font-serif text-[13px] leading-snug text-white/90"
            style={{ background: glow }}
          >
            {volumeInfo.title}
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/55 to-transparent" />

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
        <p className="mt-0.5 truncate text-xs text-muted-foreground">{volumeInfo.authors.join(', ')}</p>
        <p className="mt-0.5 text-[11px] text-muted-foreground/80">
          {formatReadingTime(readingTimeMinutes(book))} read
        </p>
      </div>
    </Link>
  );
}
