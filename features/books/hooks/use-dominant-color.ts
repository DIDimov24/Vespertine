import { useState, useEffect } from 'react';
import { FastAverageColor } from 'fast-average-color';

const fac = new FastAverageColor();

type ColorResult = {
  hex: string;
  isDark: boolean;
  isLight: boolean;
};

export function useDominantColor(src: string | undefined): ColorResult | null {
  const [result, setResult] = useState<ColorResult | null>(null);

  useEffect(() => {
    if (!src) return;
    let cancelled = false;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    img.onload = async () => {
      if (cancelled) return;

      const color = await fac.getColorAsync(img);
      if (!cancelled) {
        setResult({
          hex: color.hex,
          isDark: color.isDark,
          isLight: color.isLight,
        });
      }
    };

    return () => {
      cancelled = true;
    };
  }, [src]);

  return result;
}
