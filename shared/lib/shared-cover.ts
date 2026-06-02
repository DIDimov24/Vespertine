// Tiny hand-off store for the Library/hero → detail shared-element transition.
// Client-side navigation keeps this module alive, so the source cover's screen
// rect set on click can be read by the detail page on mount to run a FLIP.

export type CoverRect = { top: number; left: number; width: number; height: number }

let pending: { id: string; rect: CoverRect } | null = null

export function rememberCover(id: string, rect: CoverRect): void {
  pending = { id, rect }
}

/** Returns and clears the stored rect if it matches `id`, else null. */
export function takeCover(id: string): CoverRect | null {
  if (pending && pending.id === id) {
    const rect = pending.rect
    pending = null
    return rect
  }
  return null
}
