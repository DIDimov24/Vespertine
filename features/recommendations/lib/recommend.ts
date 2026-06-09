import type { Book } from '@/shared/lib/types';
import { bookDecade, genresOf, lengthBucket } from '@/features/library';

/**
 * A single piece of evidence about a user's taste, keyed by book.
 * Merged from `user_books` (favorite / status / rating) and owned books
 * (purchased via `order_items`).
 */
export type SignalInput = {
  bookId: string;
  favorited: boolean;
  status: 'want_to_read' | 'reading' | 'finished' | null;
  rating: number | null;
  owned: boolean;
};

/** How strongly one signal book represents the user's taste. */
function signalWeight(s: SignalInput): number {
  let w = 0;
  if (s.favorited) w += 3;
  if (s.owned) w += 2;
  switch (s.status) {
    case 'finished':
      w += 2.5;
      break;
    case 'reading':
      w += 2;
      break;
    case 'want_to_read':
      w += 1;
      break;
  }
  if (s.rating != null) w += s.rating * 0.5; // 1..5 stars -> 0.5..2.5
  return w;
}

type Weighted<K> = { weights: Map<K, number>; total: number };

export type TasteProfile = {
  authors: Weighted<string>;
  genres: Weighted<string>;
  decades: Weighted<number>;
  lengths: Weighted<string>;
  languages: Weighted<string>;
  /** Number of signal books that contributed (positive weight, resolved in catalog). */
  size: number;
};

function emptyWeighted<K>(): Weighted<K> {
  return { weights: new Map<K, number>(), total: 0 };
}

function add<K>(w: Weighted<K>, key: K, amount: number): void {
  w.weights.set(key, (w.weights.get(key) ?? 0) + amount);
  w.total += amount;
}

/** Preference for `key` as a fraction of the facet's total weight (0..1). */
function frac<K>(w: Weighted<K>, key: K): number {
  if (w.total <= 0) return 0;
  return (w.weights.get(key) ?? 0) / w.total;
}

const clamp01 = (x: number): number => (x < 0 ? 0 : x > 1 ? 1 : x);

/**
 * Build weighted preference distributions across author, genre, decade,
 * length and language from the user's signal books.
 */
export function buildTasteProfile(catalog: Book[], signals: SignalInput[]): TasteProfile {
  const byId = new Map(catalog.map(b => [b.id, b]));
  const profile: TasteProfile = {
    authors: emptyWeighted(),
    genres: emptyWeighted(),
    decades: emptyWeighted(),
    lengths: emptyWeighted(),
    languages: emptyWeighted(),
    size: 0,
  };

  for (const signal of signals) {
    const book = byId.get(signal.bookId);
    if (!book) continue;
    const w = signalWeight(signal);
    if (w <= 0) continue;

    profile.size += 1;
    for (const author of book.volumeInfo.authors) add(profile.authors, author, w);
    for (const genre of genresOf(book)) add(profile.genres, genre, w);
    const decade = bookDecade(book);
    if (decade > 0) add(profile.decades, decade, w);
    add(profile.lengths, lengthBucket(book.volumeInfo.pageCount), w);
    add(profile.languages, book.language, w);
  }

  return profile;
}

const WEIGHTS = {
  author: 0.35,
  genre: 0.3,
  decade: 0.1,
  length: 0.1,
  language: 0.1,
  rating: 0.05,
};

/** Match score of one candidate book against the taste profile (0..1). */
export function scoreBook(book: Book, profile: TasteProfile): number {
  let authorScore = 0;
  for (const author of book.volumeInfo.authors) authorScore += frac(profile.authors, author);

  let genreScore = 0;
  for (const genre of genresOf(book)) genreScore += frac(profile.genres, genre);

  const decade = bookDecade(book);
  let decadeScore = 0;
  if (decade > 0) {
    decadeScore =
      frac(profile.decades, decade) +
      0.5 * (frac(profile.decades, decade - 10) + frac(profile.decades, decade + 10));
  }

  const lengthScore = frac(profile.lengths, lengthBucket(book.volumeInfo.pageCount));
  const languageScore = frac(profile.languages, book.language);
  const ratingQuality = clamp01((book.googleRating ?? 0) / 5);

  return (
    WEIGHTS.author * clamp01(authorScore) +
    WEIGHTS.genre * clamp01(genreScore) +
    WEIGHTS.decade * clamp01(decadeScore) +
    WEIGHTS.length * lengthScore +
    WEIGHTS.language * languageScore +
    WEIGHTS.rating * ratingQuality
  );
}

export type ScoredBook = { book: Book; score: number };

/**
 * Rank the whole catalog against the user's taste profile and return the
 * top `limit` matches (highest score first). Nothing is excluded — books the
 * user already engaged with stay eligible and may rank highly.
 */
export function recommendBooks(
  catalog: Book[],
  signals: SignalInput[],
  { limit = 60 }: { limit?: number } = {},
): ScoredBook[] {
  const profile = buildTasteProfile(catalog, signals);
  if (profile.size === 0) return [];

  return catalog
    .map(book => ({ book, score: scoreBook(book, profile) }))
    .filter(s => s.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        (b.book.googleRating ?? 0) - (a.book.googleRating ?? 0) ||
        a.book.volumeInfo.title.localeCompare(b.book.volumeInfo.title),
    )
    .slice(0, limit);
}
