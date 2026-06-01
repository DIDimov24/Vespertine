"use client"

import { cn } from '@/shared/lib/utils'

export function TallyRail({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col items-center gap-1 py-4', className)}>
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="bg-[var(--detail-fg)]/25"
          style={{
            width: i % 5 === 4 ? 18 : 2,
            height: i % 5 === 4 ? 2 : 14,
            borderRadius: 1,
            transform: i % 5 === 4 ? 'rotate(-20deg)' : undefined,
          }}
        />
      ))}
    </div>
  )
}
