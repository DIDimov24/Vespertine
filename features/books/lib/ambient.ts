// Remembers the last ambient cover colour across client-side navigation so the
// detail page can crossfade from the previous book's hue into the next one's.

let last: string | null = null;

export function rememberAmbient(hex: string): void {
  last = hex;
}

export function lastAmbient(): string | null {
  return last;
}
