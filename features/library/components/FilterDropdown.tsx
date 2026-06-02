"use client"

import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/shared/lib/utils'

export type FilterOption = { value: string; label: string }

type FilterDropdownProps = {
  label: string
  options: FilterOption[]
  selected: string[]
  onToggle: (value: string) => void
}

/** A multi-select facet menu: button + checkbox panel, closes on outside click / Escape. */
export function FilterDropdown({ label, options, selected, onToggle }: FilterDropdownProps) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const reduce = useReducedMotion()
  const count = selected.length

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className={cn(
          'flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm transition-colors',
          count > 0
            ? 'border-(--color-primary)/50 bg-(--color-primary)/10 text-(--color-foreground)'
            : 'border-border/60 text-muted-foreground hover:text-(--color-foreground) hover:border-border',
        )}
      >
        <span>{label}</span>
        {count > 0 && (
          <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-(--color-primary) px-1 text-[10px] font-semibold text-(--color-primary-foreground)">
            {count}
          </span>
        )}
        <ChevronDown
          size={14}
          className={cn('transition-transform', open && 'rotate-180')}
          aria-hidden
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            role="group"
            aria-label={label}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 z-30 mt-2 max-h-72 w-60 overflow-auto rounded-2xl border border-border bg-(--color-popover) p-1.5 shadow-xl"
          >
            {options.length === 0 && (
              <p className="px-3 py-2 text-sm text-muted-foreground">No options</p>
            )}
            {options.map(option => {
              const checked = selected.includes(option.value)
              return (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-(--color-foreground) hover:bg-muted/60"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggle(option.value)}
                    className="size-4 shrink-0 accent-(--color-primary)"
                  />
                  <span className="leading-tight">{option.label}</span>
                </label>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
