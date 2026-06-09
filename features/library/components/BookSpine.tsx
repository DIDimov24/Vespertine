'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import type { Book } from '@/shared/lib/types';
import { rememberCover } from '@/shared/lib/shared-cover';

function spineColor(book: Book): string {
  if (book.dominantColor) return book.dominantColor;
  let hash = 0;
  const title = book.volumeInfo.title;
  for (let i = 0; i < title.length; i++) hash = (hash * 31 + title.charCodeAt(i)) >>> 0;
  const hue = 18 + (hash % 40);
  const sat = 28 + (hash % 18);
  const light = 22 + (hash % 12);
  return `hsl(${hue} ${sat}% ${light}%)`;
}

function isLight(color: string): boolean {
  const hex = color.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    let h = hex[1];
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.6;
  }
  const hsl = color.match(/hsl\(\s*[\d.]+\s+[\d.]+%\s+([\d.]+)%/i);
  if (hsl) return Number(hsl[1]) > 62;
  return false;
}

export function BookSpine({ book }: { book: Book }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const width = 32 + Math.min(46, Math.round(book.volumeInfo.pageCount / 18));
  const background = spineColor(book);
  const light = isLight(background);
  const titleColor = light ? 'rgba(0,0,0,0.95)' : 'rgba(255,255,255,0.9)';
  const authorColor = light ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.55)';

  const handoff = () => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    rememberCover(book.id, { top: r.top, left: r.left, width: r.width, height: r.height });
  };

  return (
    <motion.div
      whileHover={reduce ? undefined : { y: -10 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >
      <Link
        ref={ref}
        href={`/book/${book.id}`}
        onClick={handoff}
        title={`${book.volumeInfo.title} - ${book.volumeInfo.authors.join(', ')}`}
        className="group relative flex h-60 items-center justify-center overflow-hidden rounded-sm shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-(--color-ring) focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        style={{ width, background }}
      >
        <span className="pointer-events-none absolute inset-y-0 left-0 w-px bg-white/25" aria-hidden />
        <span className="pointer-events-none absolute inset-y-0 right-0 w-px bg-black/30" aria-hidden />
        <span
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)' }}
          aria-hidden
        />
        <span
          className="px-1 font-serif text-[11px] leading-tight"
          style={{
            color: titleColor,
            writingMode: 'vertical-rl',
            textOrientation: 'mixed',
            transform: 'rotate(180deg)',
            maxHeight: '90%',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {book.volumeInfo.title}
          <span style={{ color: authorColor }}> · {book.volumeInfo.authors[0]}</span>
        </span>
      </Link>
    </motion.div>
  );
}
