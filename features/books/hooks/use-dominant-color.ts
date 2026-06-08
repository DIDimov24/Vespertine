'use client';

import { useState, useEffect } from 'react';
import { FastAverageColor } from 'fast-average-color';

const fac = new FastAverageColor();
const LS_PREFIX = 'vsp:color:';

export type ColorResult = {
  hex: string;
  isDark: boolean;
  isLight: boolean;
};

// In-memory cache: render-time source of truth so a known colour is returned
// instantly, with no synchronous setState inside the effect.
const cache = new Map<string, ColorResult>();

function fromHex(hex: string): ColorResult {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  // Perceived luminance (ITU-R BT.601).
  const isDark = 0.299 * r + 0.587 * g + 0.114 * b < 128;
  return { hex, isDark, isLight: !isDark };
}

function readLS(src: string): ColorResult | null {
  if (typeof window === 'undefined') return null;
  try {
    const v = localStorage.getItem(LS_PREFIX + src);
    return v ? fromHex(v) : null;
  } catch {
    return null;
  }
}

function writeLS(src: string, hex: string): void {
  try {
    localStorage.setItem(LS_PREFIX + src, hex);
  } catch {
    // storage full / unavailable — in-memory cache still applies
  }
}

/**
 * Resolve a cover's ambient colour, aggressively cached so the page background
 * never changes mid-view:
 *   1. `initialHex` (precomputed in the DB) — returned synchronously, no flash.
 *   2. localStorage — survives reloads for covers sampled on the client.
 *   3. live sampling via fast-average-color — last resort, then persisted to (2).
 */
export function useDominantColor(
  src: string | undefined,
  initialHex?: string | null,
): ColorResult | null {
  // Seed the cache during render so the first paint already has the colour.
  // Idempotent, so safe to do here.
  if (src && !cache.has(src)) {
    if (initialHex) cache.set(src, fromHex(initialHex));
    else {
      const stored = readLS(src);
      if (stored) cache.set(src, stored);
    }
  }

  const [, bump] = useState(0);

  useEffect(() => {
    if (!src || cache.has(src)) return;

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    img.onload = async () => {
      if (cancelled) return;
      const color = await fac.getColorAsync(img);
      const value: ColorResult = {
        hex: color.hex,
        isDark: color.isDark,
        isLight: color.isLight,
      };
      cache.set(src, value);
      writeLS(src, color.hex);
      if (!cancelled) bump(n => n + 1);
    };

    return () => {
      cancelled = true;
    };
  }, [src]);

  return (src ? cache.get(src) : undefined) ?? null;
}
