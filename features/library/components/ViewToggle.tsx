"use client"

import { LayoutGrid, Library } from 'lucide-react'
import { cn } from '@/shared/lib/utils'
import type { LibraryView } from '../hooks/use-library-filters'

export function ViewToggle({
  view,
  onChange,
}: {
  view: LibraryView
  onChange: (view: LibraryView) => void
}) {
  const options: { id: LibraryView; label: string; Icon: typeof LayoutGrid }[] = [
    { id: 'cover', label: 'Cover view', Icon: LayoutGrid },
    { id: 'spine', label: 'Spine view', Icon: Library },
  ]

  return (
    <div className="flex items-center rounded-xl border border-border/60 p-0.5" role="group" aria-label="Library view">
      {options.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          aria-pressed={view === id}
          aria-label={label}
          title={label}
          className={cn(
            'rounded-lg p-1.5 transition-colors',
            view === id
              ? 'bg-(--color-primary)/15 text-(--color-foreground)'
              : 'text-muted-foreground hover:text-(--color-foreground)',
          )}
        >
          <Icon size={16} />
        </button>
      ))}
    </div>
  )
}
