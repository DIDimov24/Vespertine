'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import type { Book } from '@/shared/lib/types';

export function SearchResultCard({ book, priority = false }: { book: Book; priority?: boolean }) {
  const { title, authors, imageLinks } = book.volumeInfo;
  return (
    <motion.li
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120, damping: 18 } },
      }}
    >
      <Link href={`/book/${book.id}`} className="group block">
        <div className="relative aspect-2/3 overflow-hidden rounded-lg bg-muted">
          {imageLinks.thumbnail ? (
            <Image
              src={imageLinks.thumbnail}
              alt={title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              priority={priority}
            />
          ) : (
            <div className="h-full w-full" />
          )}
        </div>
        <p className="mt-2 font-serif text-sm font-medium leading-snug text-(--color-foreground) line-clamp-2">
          {title}
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">{authors.join(', ')}</p>
      </Link>
    </motion.li>
  );
}
