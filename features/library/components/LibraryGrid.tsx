'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { Book } from '@/shared/lib/types';
import { loadMoreBooks } from '../actions';
import {
  bookDecade,
  decadeLabel,
  genresOf,
  languageLabel,
  lengthBucket,
  readingTimeMinutes,
  sortComparator,
  uniqueAuthors,
  uniqueDecades,
  uniqueGenres,
  uniqueLanguages,
  LENGTH_BUCKETS,
} from '../lib/book-facets';
import { useLibraryFilters, type FacetKey } from '../hooks/use-library-filters';
import { FilterBar } from './FilterBar';
import { ActiveChips, type Chip } from './ActiveChips';
import { BookGridCard } from './BookGridCard';
import { BookGridCardSkeleton } from './BookGridCardSkeleton';
import { BookSpine } from './BookSpine';
import { ViewToggle } from './ViewToggle';
import { SurpriseButton } from './SurpriseButton';
import type { FilterOption } from './FilterDropdown';

const LENGTH_OPTIONS: FilterOption[] = LENGTH_BUCKETS.map(b => ({
  value: b.id,
  label: b.label,
}));
const LENGTH_SHORT: Record<string, string> = {
  short: 'Short',
  medium: 'Medium',
  tome: 'Tome',
};

function intersects(a: string[], b: string[]): boolean {
  return a.some(v => b.includes(v));
}

function applyFilters(
  books: Book[],
  filters: ReturnType<typeof useLibraryFilters>['filters'],
): Book[] {
  return books.filter(book => {
    if (filters.genres.length && !intersects(genresOf(book), filters.genres))
      return false;
    if (filters.decades.length && !filters.decades.includes(String(bookDecade(book))))
      return false;
    if (filters.authors.length && !intersects(book.volumeInfo.authors, filters.authors))
      return false;
    if (filters.languages.length && !filters.languages.includes(book.language))
      return false;
    if (
      filters.lengths.length &&
      !filters.lengths.includes(lengthBucket(book.volumeInfo.pageCount))
    )
      return false;
    if (filters.readingMax != null && readingTimeMinutes(book) > filters.readingMax)
      return false;
    return true;
  });
}

export function LibraryGrid({ books }: { books: Book[] }) {
  const { filters, toggle, removeValue, setSort, setReadingMax, setView, clearAll } =
    useLibraryFilters();
  const reduce = useReducedMotion();

  const [baseBooks, setBaseBooks] = useState(books);
  const [extraBooks, setExtraBooks] = useState<Book[]>([]);
  const [hasMore, setHasMore] = useState(books.length >= 100);
  const [loadingMore, setLoadingMore] = useState(false);

  async function handleLoadMore() {
    setLoadingMore(true);
    const more = await loadMoreBooks({
      genres: filters.genres,
      authors: filters.authors,
      language: filters.languages.length === 1 ? filters.languages[0] : undefined,
      offset: baseBooks.length + extraBooks.length,
    });
    setExtraBooks(prev => {
      const seen = new Set([...baseBooks, ...prev].map(b => b.id));
      return [...prev, ...more.filter(b => !seen.has(b.id))];
    });
    setHasMore(more.length >= 100);
    setLoadingMore(false);
  }

  const allBooks = [...baseBooks, ...extraBooks];

  const options = {
    genres: uniqueGenres(allBooks).map(g => ({ value: g, label: g })),
    decades: uniqueDecades(allBooks).map(d => ({
      value: String(d),
      label: decadeLabel(d),
    })),
    authors: uniqueAuthors(allBooks).map(a => ({ value: a, label: a })),
    languages: uniqueLanguages(allBooks).map(l => ({
      value: l,
      label: languageLabel(l),
    })),
    lengths: LENGTH_OPTIONS,
  };

  const readingBounds = (() => {
    const times = allBooks.map(readingTimeMinutes);
    if (times.length === 0) return { min: 0, max: 600 };
    return {
      min: Math.floor(Math.min(...times) / 30) * 30,
      max: Math.ceil(Math.max(...times) / 30) * 30,
    };
  })();

  const results = [
    ...applyFilters(baseBooks, filters).sort(sortComparator(filters.sort)),
    ...applyFilters(extraBooks, filters),
  ];

  const chips: Chip[] = (() => {
    const out: Chip[] = [];
    const push = (key: FacetKey, value: string, label: string) =>
      out.push({ id: `${key}:${value}`, label, onRemove: () => removeValue(key, value) });
    filters.genres.forEach(v => push('genres', v, v));
    filters.decades.forEach(v => push('decades', v, decadeLabel(Number(v))));
    filters.authors.forEach(v => push('authors', v, v));
    filters.languages.forEach(v => push('languages', v, languageLabel(v)));
    filters.lengths.forEach(v => push('lengths', v, LENGTH_SHORT[v] ?? v));
    if (filters.readingMax != null) {
      out.push({
        id: 'reading',
        label: `≤ ${Math.round(filters.readingMax / 60)}h read`,
        onRemove: () => setReadingMax(null),
      });
    }
    return out;
  })();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <FilterBar
          filters={filters}
          options={options}
          readingBounds={readingBounds}
          onToggle={toggle}
          onSort={setSort}
          onReadingMax={setReadingMax}
        />
        <div className="flex items-center gap-2.5">
          <SurpriseButton books={results} />
          <ViewToggle view={filters.view} onChange={setView} />
        </div>
      </div>

      <ActiveChips
        chips={chips}
        resultCount={results.length}
        total={allBooks.length}
        onClearAll={clearAll}
      />

      {results.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 py-20 text-center">
          <p className="font-serif text-xl text-(--color-foreground)">
            No volumes match those filters
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-3 text-sm font-medium text-(--color-primary) underline-offset-4 hover:underline"
          >
            Clear all filters
          </button>
        </div>
      ) : filters.view === 'spine' ? (
        <motion.div
          key={`spine:${JSON.stringify(filters)}`}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.35 }}
          className="flex flex-wrap items-end gap-1.5 rounded-2xl border-b-4 border-(--color-primary)/30 bg-black/3 px-3 pb-1 pt-6 dark:bg-white/2"
        >
          {results.map(book => (
            <BookSpine key={book.id} book={book} />
          ))}
        </motion.div>
      ) : (
        <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {results.map(book => (
            <motion.li
              key={book.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            >
              <BookGridCard book={book} />
            </motion.li>
          ))}
          {loadingMore &&
            Array.from({ length: 12 }).map((_, i) => (
              <li key={`skeleton-${i}`}>
                <BookGridCardSkeleton />
              </li>
            ))}
        </ul>
      )}

      {hasMore && !loadingMore && (
        <div className="flex justify-center pt-4 pb-2">
          <button
            type="button"
            onClick={handleLoadMore}
            className="rounded-2xl border border-border bg-(--color-card) px-8 py-3 text-sm font-medium text-(--color-foreground) transition-colors hover:border-(--color-primary)/50 hover:bg-(--color-primary)/5"
          >
            Show more
          </button>
        </div>
      )}
    </div>
  );
}
