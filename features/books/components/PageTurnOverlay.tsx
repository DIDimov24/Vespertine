"use client"

import { motion } from 'framer-motion'

/**
 * A full-screen "page" that peels away in the direction of travel, used for
 * prev/next navigation on the detail page. `next` turns toward the left,
 * `prev` toward the right.
 */
export function PageTurnOverlay({
  direction,
  color,
}: {
  direction: 'next' | 'prev'
  color: string
}) {
  const isNext = direction === 'next'

  return (
    <div className="fixed inset-0 z-[60] pointer-events-none" style={{ perspective: 2200 }}>
      <motion.div
        className="absolute inset-0"
        style={{
          background: color,
          transformOrigin: isNext ? 'left center' : 'right center',
          backfaceVisibility: 'hidden',
          boxShadow: isNext
            ? 'inset -40px 0 60px rgba(0,0,0,0.45)'
            : 'inset 40px 0 60px rgba(0,0,0,0.45)',
        }}
        initial={{ rotateY: 0 }}
        animate={{ rotateY: isNext ? -105 : 105 }}
        transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
      >
        {/* A soft sheen sweeping across the turning page */}
        <div
          className="absolute inset-0"
          style={{
            background: isNext
              ? 'linear-gradient(90deg, transparent 60%, rgba(255,255,255,0.12) 100%)'
              : 'linear-gradient(270deg, transparent 60%, rgba(255,255,255,0.12) 100%)',
          }}
        />
      </motion.div>
    </div>
  )
}
