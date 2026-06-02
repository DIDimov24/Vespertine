import type { Book, Mood } from './mock-books'

// ── Moods & languages ────────────────────────────────────────────────────────

/** Display order for the mood facet. */
export const MOODS: Mood[] = [
  'Cozy',
  'Melancholy',
  'Adventurous',
  'Cerebral',
  'Unsettling',
  'Hopeful',
  'Romantic',
  'Epic',
  'Meditative',
  'Bleak',
  'Whimsical',
  'Haunting',
]

export const LANGUAGE_LABELS: Record<string, string> = {
  en: 'English',
  es: 'Spanish',
  ru: 'Russian',
  fr: 'French',
  de: 'German',
  it: 'Italian',
  pt: 'Portuguese',
  zh: 'Chinese',
  he: 'Hebrew',
}

export function languageLabel(code: string): string {
  return LANGUAGE_LABELS[code] ?? code.toUpperCase()
}

// ── Reading time ─────────────────────────────────────────────────────────────

/** Minutes of reading per page. */
export const READING_PACE = 1.5

export function readingTimeMinutes(book: Book): number {
  return Math.round(book.volumeInfo.pageCount * READING_PACE)
}

export function formatReadingTime(min: number): string {
  const h = Math.floor(min / 60)
  const m = min % 60
  if (h === 0) return `${m}m`
  return m === 0 ? `${h}h` : `${h}h ${m}m`
}

// ── Author / year / decade ───────────────────────────────────────────────────

export function authorSurname(book: Book): string {
  const author = book.volumeInfo.authors[0] ?? ''
  const parts = author.trim().split(/\s+/)
  return parts[parts.length - 1] ?? ''
}

export function bookYear(book: Book): number {
  return parseInt(book.volumeInfo.publishedDate.slice(0, 4), 10) || 0
}

export function bookDecade(book: Book): number {
  const year = bookYear(book)
  return year > 0 ? Math.floor(year / 10) * 10 : 0
}

export function decadeLabel(decade: number): string {
  return decade > 0 ? `${decade}s` : 'Unknown'
}

// ── Length buckets ───────────────────────────────────────────────────────────

export type LengthBucket = 'short' | 'medium' | 'tome'

export const LENGTH_BUCKETS: { id: LengthBucket; label: string }[] = [
  { id: 'short', label: 'Short · under 200pp' },
  { id: 'medium', label: 'Medium · 200–500pp' },
  { id: 'tome', label: 'Tome · over 500pp' },
]

export function lengthBucket(pageCount: number): LengthBucket {
  if (pageCount < 200) return 'short'
  if (pageCount > 500) return 'tome'
  return 'medium'
}

export function lengthBucketLabel(id: string): string {
  return LENGTH_BUCKETS.find(b => b.id === id)?.label ?? id
}

// ── Genre normalization ──────────────────────────────────────────────────────
// Raw `categories` are inconsistent; collapse them into a tidy, controlled set.
// A value of `null` drops the raw tag (it's a theme/setting, not a genre).

const GENRE_MAP: Record<string, string | null> = {
  Fantasy: 'Fantasy',
  'Science Fiction': 'Science Fiction',
  Fiction: 'Fiction',
  'Literary Fiction': 'Literary Fiction',
  'Classic Literature': 'Classics',
  Classic: 'Classics',
  'Historical Fiction': 'Historical Fiction',
  Philosophy: 'Philosophy',
  Psychology: 'Psychology',
  'Non-Fiction': 'Nonfiction',
  Anthropology: 'Nonfiction',
  History: 'History',
  'Magical Realism': 'Magical Realism',
  Mystery: 'Mystery',
  Gothic: 'Gothic',
  'Gothic Horror': 'Gothic',
  Comedy: 'Humor',
  Adventure: 'Adventure',
  Memoir: 'Memoir',
  Autobiographical: 'Memoir',
  Contemporary: 'Contemporary',
  Mythology: 'Mythology',
  Western: 'Western',
  'Short Stories': 'Short Stories',
  'True Crime': 'True Crime',
  Modernism: 'Literary Fiction',
  Postmodern: 'Literary Fiction',
  Environmental: null,
  'Post-Apocalyptic': null,
}

export function genresOf(book: Book): string[] {
  const out: string[] = []
  for (const raw of book.volumeInfo.categories) {
    const canonical = raw in GENRE_MAP ? GENRE_MAP[raw] : raw
    if (canonical && !out.includes(canonical)) out.push(canonical)
  }
  return out.length > 0 ? out : ['Fiction']
}

// ── Sorting ──────────────────────────────────────────────────────────────────

export type SortKey =
  | 'title-asc'
  | 'title-desc'
  | 'author-asc'
  | 'year-desc'
  | 'year-asc'
  | 'pages-asc'
  | 'pages-desc'
  | 'added-desc'
  | 'rating-desc'

export const DEFAULT_SORT: SortKey = 'title-asc'

export const SORTS: { id: SortKey; label: string }[] = [
  { id: 'title-asc', label: 'Title · A–Z' },
  { id: 'title-desc', label: 'Title · Z–A' },
  { id: 'author-asc', label: 'Author surname' },
  { id: 'year-desc', label: 'Year · newest' },
  { id: 'year-asc', label: 'Year · oldest' },
  { id: 'pages-asc', label: 'Pages · shortest' },
  { id: 'pages-desc', label: 'Pages · longest' },
  { id: 'added-desc', label: 'Recently added' },
  { id: 'rating-desc', label: 'Rating' },
]

export function sortComparator(key: SortKey): (a: Book, b: Book) => number {
  switch (key) {
    case 'title-desc':
      return (a, b) => b.volumeInfo.title.localeCompare(a.volumeInfo.title)
    case 'author-asc':
      return (a, b) =>
        authorSurname(a).localeCompare(authorSurname(b)) ||
        a.volumeInfo.title.localeCompare(b.volumeInfo.title)
    case 'year-desc':
      return (a, b) => bookYear(b) - bookYear(a)
    case 'year-asc':
      return (a, b) => bookYear(a) - bookYear(b)
    case 'pages-asc':
      return (a, b) => a.volumeInfo.pageCount - b.volumeInfo.pageCount
    case 'pages-desc':
      return (a, b) => b.volumeInfo.pageCount - a.volumeInfo.pageCount
    case 'added-desc':
      return (a, b) => b.addedAt.localeCompare(a.addedAt)
    case 'rating-desc':
      return (a, b) => b.rating - a.rating
    case 'title-asc':
    default:
      return (a, b) => a.volumeInfo.title.localeCompare(b.volumeInfo.title)
  }
}

// ── Facet option lists (derived from a book set) ─────────────────────────────

export function uniqueGenres(books: Book[]): string[] {
  const set = new Set<string>()
  for (const book of books) for (const g of genresOf(book)) set.add(g)
  return [...set].sort((a, b) => a.localeCompare(b))
}

export function uniqueDecades(books: Book[]): number[] {
  const set = new Set<number>()
  for (const book of books) {
    const d = bookDecade(book)
    if (d > 0) set.add(d)
  }
  return [...set].sort((a, b) => b - a)
}

export function uniqueAuthors(books: Book[]): string[] {
  const set = new Set<string>()
  for (const book of books) for (const a of book.volumeInfo.authors) set.add(a)
  return [...set].sort((a, b) => {
    const sa = a.split(/\s+/).pop() ?? a
    const sb = b.split(/\s+/).pop() ?? b
    return sa.localeCompare(sb)
  })
}

export function uniqueLanguages(books: Book[]): string[] {
  const set = new Set<string>()
  for (const book of books) set.add(book.language)
  return [...set].sort((a, b) => languageLabel(a).localeCompare(languageLabel(b)))
}
