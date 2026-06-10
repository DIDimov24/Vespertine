const LIGHT_TEXT = 'rgba(245,240,228,0.95)';
const DARK_TEXT = 'rgba(10,5,2,0.95)';

export function isLightColor(color: string): boolean {
  const hex = color.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    let h = hex[1];
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.6;
  }
  const rgb = color.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  if (rgb) {
    return (
      (0.2126 * Number(rgb[1]) + 0.7152 * Number(rgb[2]) + 0.0722 * Number(rgb[3])) / 255 > 0.6
    );
  }
  const hsl = color.match(/hsl\(\s*[\d.]+\s+[\d.]+%\s+([\d.]+)%/i);
  if (hsl) return Number(hsl[1]) > 62;
  return false;
}

export function adaptiveTextColor(background: string | null | undefined): string {
  if (!background) return LIGHT_TEXT;
  return isLightColor(background) ? DARK_TEXT : LIGHT_TEXT;
}
