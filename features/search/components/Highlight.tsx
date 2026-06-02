import type { ReactNode } from 'react'

/** Wraps every case-insensitive occurrence of `query` in `text` with a <mark>. */
export function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim()
  if (!q) return <>{text}</>

  const lowerText = text.toLowerCase()
  const lowerQuery = q.toLowerCase()
  const parts: ReactNode[] = []
  let cursor = 0
  let key = 0
  let idx = lowerText.indexOf(lowerQuery)

  while (idx !== -1) {
    if (idx > cursor) parts.push(text.slice(cursor, idx))
    parts.push(
      <mark
        key={key++}
        className="rounded bg-(--color-accent)/30 px-0.5 text-(--color-foreground)"
      >
        {text.slice(idx, idx + lowerQuery.length)}
      </mark>,
    )
    cursor = idx + lowerQuery.length
    idx = lowerText.indexOf(lowerQuery, cursor)
  }
  if (cursor < text.length) parts.push(text.slice(cursor))

  return <>{parts}</>
}
