'use client';

import { useState, useEffect } from 'react';
import { FastAverageColor } from 'fast-average-color';

const fac = new FastAverageColor();

export type ColorResult = {
  hex: string;
  isDark: boolean;
  isLight: boolean;
};

// Cache sampled colours per source so revisiting a book is instant (and the
// ambient background can crossfade without re-sampling on every navigation).
const cache = new Map<string, ColorResult>();

export function useDominantColor(src: string | undefined): ColorResult | null {
  // `sampled` is only written from the async load callback. The cache is the
  // render-time source of truth, so a cached colour is returned instantly with
  // no synchronous setState inside the effect.
  const [sampled, setSampled] = useState<ColorResult | null>(null);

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
      if (!cancelled) setSampled(value);
    };

    return () => {
      cancelled = true;
    };
  }, [src]);

  return (src ? cache.get(src) : undefined) ?? sampled ?? null;
}
