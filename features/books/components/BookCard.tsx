'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Book3D } from './Book3D';
import type { Book } from '@/shared/lib/types';

type BookCardProps = {
  book: Book;
  size?: 'sm' | 'md';
  progress?: number;
};

export function BookCard({ book, size = 'md', progress }: BookCardProps) {
  const router = useRouter();
  const { volumeInfo } = book;
  const [hovered, setHovered] = useState(false);

  const glowColor = book.dominantColor ?? '#5c3a1e';

  return (
    <motion.div
      className="shrink-0 cursor-pointer relative"
      whileHover={{ y: -16, scale: 1.07 }}
      transition={{ type: 'spring', stiffness: 280, damping: 20 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => router.push(`/book/${book.id}`)}
    >
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          bottom: 4,
          width: '70%',
          height: '40%',
          background: glowColor,
          filter: 'blur(22px)',
          borderRadius: '50%',
        }}
        animate={{ opacity: hovered ? 0.65 : 0, scaleX: hovered ? 1.1 : 0.6 }}
        transition={{ duration: 0.2 }}
      />

      <Book3D
        cover={volumeInfo.imageLinks.thumbnail}
        title={volumeInfo.title}
        author={volumeInfo.authors[0]}
        dominantColor={book.dominantColor}
        size={size}
        pageCount={volumeInfo.pageCount}
        maxDepthFactor={1.5}
        rotationY={-26}
        rotationX={4}
        interactive
        glare
      />

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-x-0 bottom-0 flex flex-col items-center pointer-events-none"
            style={{ paddingBottom: 6 }}
          >
            <span
              className="text-center font-serif leading-tight"
              style={{
                fontSize: size === 'sm' ? 8 : 10,
                color: 'rgba(245,240,228,0.9)',
                textShadow: '0 1px 6px rgba(0,0,0,0.8)',
                maxWidth: size === 'sm' ? 80 : 110,
                overflow: 'hidden',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
              }}
            >
              {volumeInfo.title}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {progress != null && progress > 0 && (
        <div className="absolute bottom-0 inset-x-0 h-0.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-(--color-primary) rounded-full"
            style={{ width: `${Math.min(progress * 100, 100)}%` }}
          />
        </div>
      )}
    </motion.div>
  );
}
