'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { animate, motion, useMotionValue, useReducedMotion } from 'framer-motion';
import { takeCover } from '@/shared/lib/shared-cover';

/**
 * Wraps the detail-page cover and, on mount, runs a FLIP from the rect the user
 * clicked in the Library/hero (if any) so the cover appears to fly and scale
 * into place. Falls back to a gentle scale/fade when arriving directly.
 */
export function CoverFlip({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);
  const opacity = useMotionValue(1);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node || reduce) return;

    const source = takeCover(id);
    const target = node.getBoundingClientRect();
    const spring = { type: 'spring', stiffness: 150, damping: 22 } as const;

    if (source && target.width > 0) {
      const dx = source.left + source.width / 2 - (target.left + target.width / 2);
      const dy = source.top + source.height / 2 - (target.top + target.height / 2);
      x.set(dx);
      y.set(dy);
      scale.set(source.width / target.width);
      animate(x, 0, spring);
      animate(y, 0, spring);
      animate(scale, 1, spring);
    } else {
      scale.set(0.9);
      opacity.set(0);
      animate(scale, 1, { type: 'spring', stiffness: 90, damping: 16 });
      animate(opacity, 1, { duration: 0.3 });
    }
  }, [id, reduce, x, y, scale, opacity]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x, y, scale, opacity, transformOrigin: 'center center' }}
    >
      {children}
    </motion.div>
  );
}
