'use client';

import { motion } from 'framer-motion';

type PraiseCardProps = {
  quote: string;
  attribution: string;
  role?: string;
};

export function PraiseCard({ quote, attribution, role }: PraiseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 80, damping: 18 }}
      className="rounded-xl p-6 border border-[var(--detail-fg)]/10 bg-[var(--detail-fg)]/5"
    >
      <p className="font-serif text-lg leading-relaxed text-[var(--detail-fg)]/80 mb-4">
        &quot;{quote}&quot;
      </p>
      <div>
        <span className="font-medium text-sm text-[var(--detail-fg)]/90">
          {attribution}
        </span>
        {role && (
          <span className="text-xs text-[var(--detail-fg)]/50 block mt-0.5">{role}</span>
        )}
      </div>
    </motion.div>
  );
}
