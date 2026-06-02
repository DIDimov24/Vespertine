"use client"

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'

export type Chip = { id: string; label: string; onRemove: () => void }

type ActiveChipsProps = {
  chips: Chip[]
  resultCount: number
  total: number
  onClearAll: () => void
}

export function ActiveChips({ chips, resultCount, total, onClearAll }: ActiveChipsProps) {
  const reduce = useReducedMotion()

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span
        className="text-sm text-muted-foreground"
        role="status"
        aria-live="polite"
      >
        <span className="font-medium text-(--color-foreground)">{resultCount}</span>
        {resultCount === total ? ' volumes' : ` of ${total} volumes`}
      </span>

      {chips.length > 0 && (
        <span className="mx-0.5 h-4 w-px bg-border/60" aria-hidden />
      )}

      <AnimatePresence initial={false}>
        {chips.map(chip => (
          <motion.button
            key={chip.id}
            type="button"
            onClick={chip.onRemove}
            layout={!reduce}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.15 }}
            className="group inline-flex items-center gap-1 rounded-full border border-(--color-primary)/40 bg-(--color-primary)/10 py-1 pl-3 pr-2 text-xs font-medium text-(--color-foreground) hover:border-(--color-primary)/70"
            aria-label={`Remove filter ${chip.label}`}
          >
            {chip.label}
            <X size={12} className="text-muted-foreground group-hover:text-(--color-foreground)" aria-hidden />
          </motion.button>
        ))}
      </AnimatePresence>

      {chips.length > 0 && (
        <button
          type="button"
          onClick={onClearAll}
          className="ml-1 text-xs font-medium text-muted-foreground underline-offset-4 hover:text-(--color-foreground) hover:underline"
        >
          Clear all
        </button>
      )}
    </div>
  )
}
