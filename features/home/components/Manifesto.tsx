'use client';

import { motion } from 'framer-motion';

export function Manifesto() {
  return (
    <section className="px-8 md:px-16 py-24 border-t border-[var(--color-border)]/40">
      <div className="max-w-4xl mx-auto text-center">
        <motion.blockquote
          className="font-serif text-4xl md:text-5xl font-light leading-[1.2] text-[var(--color-foreground)] tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 60, damping: 18 }}
        >
          &quot;A reader lives a thousand lives before he dies.
          <br />
          <em className="text-[var(--color-muted-foreground)] not-italic">
            The man who never reads lives only one.&quot;
          </em>
        </motion.blockquote>
        <motion.p
          className="mt-6 text-xs text-[var(--color-muted-foreground)] tracking-[0.15em] uppercase"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          - George R. R. Martin
        </motion.p>
      </div>
    </section>
  );
}
