"use client"

import { ArrowUpDown, Clock } from 'lucide-react'
import {
  SORTS,
  formatReadingTime,
  type SortKey,
} from '@/shared/lib/book-facets'
import { FilterDropdown, type FilterOption } from './FilterDropdown'
import type { FacetKey, LibraryFilters } from '../hooks/use-library-filters'

type FilterBarProps = {
  filters: LibraryFilters
  options: Record<Exclude<FacetKey, never>, FilterOption[]>
  readingBounds: { min: number; max: number }
  onToggle: (key: FacetKey, value: string) => void
  onSort: (sort: SortKey) => void
  onReadingMax: (minutes: number | null) => void
}

const FACET_ORDER: { key: FacetKey; label: string }[] = [
  { key: 'genres', label: 'Genre' },
  { key: 'moods', label: 'Mood' },
  { key: 'decades', label: 'Era' },
  { key: 'authors', label: 'Author' },
  { key: 'languages', label: 'Language' },
  { key: 'availability', label: 'Availability' },
  { key: 'lengths', label: 'Length' },
]

export function FilterBar({
  filters,
  options,
  readingBounds,
  onToggle,
  onSort,
  onReadingMax,
}: FilterBarProps) {
  const sliderValue = filters.readingMax ?? readingBounds.max

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {/* Sort */}
      <label className="flex items-center gap-1.5 rounded-xl border border-border/60 px-3 py-1.5 text-sm text-muted-foreground focus-within:border-border">
        <ArrowUpDown size={14} aria-hidden />
        <span className="sr-only">Sort by</span>
        <select
          value={filters.sort}
          onChange={e => onSort(e.target.value as SortKey)}
          className="cursor-pointer bg-transparent pr-1 text-(--color-foreground) outline-none"
          aria-label="Sort by"
        >
          {SORTS.map(s => (
            <option key={s.id} value={s.id} className="bg-(--color-popover)">
              {s.label}
            </option>
          ))}
        </select>
      </label>

      <span className="mx-0.5 h-5 w-px bg-border/60" aria-hidden />

      {FACET_ORDER.map(({ key, label }) => (
        <FilterDropdown
          key={key}
          label={label}
          options={options[key]}
          selected={filters[key]}
          onToggle={value => onToggle(key, value)}
        />
      ))}

      {/* Reading-time ceiling */}
      <label className="flex items-center gap-2 rounded-xl border border-border/60 px-3 py-1.5 text-sm text-muted-foreground">
        <Clock size={14} aria-hidden />
        <span className="whitespace-nowrap">
          {filters.readingMax == null
            ? 'Any length'
            : `≤ ${formatReadingTime(filters.readingMax)}`}
        </span>
        <input
          type="range"
          min={readingBounds.min}
          max={readingBounds.max}
          step={30}
          value={sliderValue}
          onChange={e => {
            const v = parseInt(e.target.value, 10)
            onReadingMax(v >= readingBounds.max ? null : v)
          }}
          aria-label="Maximum reading time in minutes"
          className="w-28 accent-(--color-primary)"
        />
      </label>
    </div>
  )
}
