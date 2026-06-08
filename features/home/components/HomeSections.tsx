'use client';

import { motion } from 'framer-motion';
import type { Book } from '@/features/books';
import { FeaturedHero } from './FeaturedHero';
import { Manifesto } from './Manifesto';
import { MoodStrip } from './MoodStrip';

export function HomeSections({ featured, books }: { featured: Book; books: Book[] }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
    >
      <FeaturedHero book={featured} />
      <Manifesto />
      <MoodStrip books={books} />
    </motion.div>
  );
}
