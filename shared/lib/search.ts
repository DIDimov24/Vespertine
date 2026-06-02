import type { Book } from './mock-books'

export type SearchSnippet = { before: string; match: string; after: string }

export type SearchMatch = {
  book: Book
  score: number
  inTitle: boolean
  inAuthor: boolean
  /** Present when the query matched somewhere in the description. */
  snippet?: SearchSnippet
}

/** Lowercase + strip diacritics, so "García" matches "garcia". */
function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(DIACRITICS, '')
}

/** Unicode combining diacritical marks (U+0300–U+036F). */
const DIACRITICS = new RegExp('[\\u0300-\\u036f]', 'g')

/** Ordered-subsequence test for typo-tolerant fuzzy matching. */
function isSubsequence(query: string, target: string): boolean {
  if (!query) return true
  let qi = 0
  for (let ti = 0; ti < target.length && qi < query.length; ti++) {
    if (target[ti] === query[qi]) qi++
  }
  return qi === query.length
}

/** Build a ~120-char window around a description match. */
function sliceSnippet(text: string, index: number, length: number): SearchSnippet {
  const radius = 60
  const start = Math.max(0, index - radius)
  const end = Math.min(text.length, index + length + radius)
  return {
    before: (start > 0 ? '…' : '') + text.slice(start, index),
    match: text.slice(index, index + length),
    after: text.slice(index + length, end) + (end < text.length ? '…' : ''),
  }
}

/**
 * Fuzzy-search across title, author and description.
 * Exact/substring hits rank highest; an ordered-subsequence fallback tolerates
 * small typos. Results are sorted by score, then title.
 */
export function searchBooks(books: Book[], rawQuery: string): SearchMatch[] {
  const trimmed = rawQuery.trim()
  if (!trimmed) return []

  const lowQuery = trimmed.toLowerCase()
  const fuzzyQuery = normalize(trimmed)
  const matches: SearchMatch[] = []

  for (const book of books) {
    const { title, description } = book.volumeInfo
    const authors = book.volumeInfo.authors.join(', ')

    const lowTitle = title.toLowerCase()
    const lowAuthors = authors.toLowerCase()
    const lowDesc = description.toLowerCase()

    const inTitle = lowTitle.includes(lowQuery)
    const inAuthor = lowAuthors.includes(lowQuery)
    const descIndex = lowDesc.indexOf(lowQuery)
    const inDesc = descIndex >= 0

    let score = 0
    if (inTitle) score += lowTitle.startsWith(lowQuery) ? 100 : 60
    if (inAuthor) score += 40
    if (inDesc) score += 20

    let snippet: SearchSnippet | undefined
    if (inDesc) snippet = sliceSnippet(description, descIndex, lowQuery.length)

    if (!inTitle && !inAuthor && !inDesc) {
      // Typo-tolerant fallback.
      if (isSubsequence(fuzzyQuery, normalize(title))) score += 15
      else if (isSubsequence(fuzzyQuery, normalize(authors))) score += 8
      else continue
    }

    matches.push({ book, score, inTitle, inAuthor, snippet })
  }

  return matches.sort(
    (a, b) =>
      b.score - a.score ||
      a.book.volumeInfo.title.localeCompare(b.book.volumeInfo.title),
  )
}
