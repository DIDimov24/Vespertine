import type { Book } from './types'

type GoogleBooksVolume = {
  id: string
  volumeInfo: {
    title?: string
    authors?: string[]
    description?: string
    publishedDate?: string
    categories?: string[]
    pageCount?: number
    imageLinks?: { thumbnail?: string; small?: string; medium?: string }
    averageRating?: number
    language?: string
  }
}

export function mapGoogleBook(item: GoogleBooksVolume): Book {
  const v = item.volumeInfo
  return {
    id: item.id,
    volumeInfo: {
      title: v.title ?? 'Untitled',
      authors: v.authors ?? ['Unknown'],
      description: v.description ?? '',
      publishedDate: v.publishedDate ?? '',
      categories: v.categories ?? [],
      pageCount: v.pageCount ?? 0,
      imageLinks: {
        thumbnail: (v.imageLinks?.thumbnail ?? '').replace('http:', 'https:'),
        small: v.imageLinks?.small?.replace('http:', 'https:'),
        medium: v.imageLinks?.medium?.replace('http:', 'https:'),
      },
    },
    googleRating: v.averageRating,
    language: v.language ?? 'en',
  }
}

export function buildGoogleBooksQuery(params: {
  q?: string
  genres?: string[]
  authors?: string[]
}): string {
  const parts: string[] = []
  if (params.q?.trim()) parts.push(params.q.trim())
  if (params.genres?.length) parts.push(...params.genres.map(g => `subject:${g}`))
  if (params.authors?.length) parts.push(...params.authors.map(a => `inauthor:"${a}"`))
  return parts.join('+') || 'subject:fiction'
}

// Google Books works without a key (rate-limited); only append one when set.
const API_KEY = process.env.GOOGLE_BOOKS_API_KEY

export async function fetchBooks(
  query: string,
  langRestrict?: string,
): Promise<Book[]> {
  const url = new URL('https://www.googleapis.com/books/v1/volumes')
  url.searchParams.set('q', query)
  url.searchParams.set('maxResults', '40')
  if (API_KEY) url.searchParams.set('key', API_KEY)
  if (langRestrict) url.searchParams.set('langRestrict', langRestrict)
  const res = await fetch(url.toString(), { next: { revalidate: 3600 } })
  if (!res.ok) return []
  const data = await res.json()
  return (data.items ?? []).map(mapGoogleBook)
}

export async function fetchBook(id: string): Promise<Book | null> {
  const url = new URL(`https://www.googleapis.com/books/v1/volumes/${id}`)
  if (API_KEY) url.searchParams.set('key', API_KEY)
  const res = await fetch(url.toString(), { next: { revalidate: 3600 } })
  if (!res.ok) return null
  return mapGoogleBook(await res.json())
}
