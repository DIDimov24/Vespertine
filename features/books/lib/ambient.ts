let last: string | null = null;

export function rememberAmbient(hex: string): void {
  last = hex;
}

export function lastAmbient(): string | null {
  return last;
}
