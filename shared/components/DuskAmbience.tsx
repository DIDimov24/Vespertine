"use client"

import { useEffect, useState } from 'react'

/**
 * Warms the palette toward "dusk" in the evening using the user's local time.
 * The tint sits *behind* page content (z-index -1) so it never reduces text
 * contrast; it simply pushes the cream/near-black backdrop toward amber as
 * evening approaches, peaking around 7pm and fading overnight.
 */
function duskIntensity(hour: number): number {
  if (hour >= 16 && hour < 22) {
    return Math.max(0, Math.min(1, 1 - Math.abs(hour + 0.5 - 19) / 3.5))
  }
  return 0
}

export function DuskAmbience() {
  const [intensity, setIntensity] = useState(0)

  useEffect(() => {
    const update = () => setIntensity(duskIntensity(new Date().getHours()))
    update()
    const timer = window.setInterval(update, 60_000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 transition-opacity duration-1000"
      style={{
        zIndex: -1,
        opacity: intensity,
        background:
          'radial-gradient(120% 80% at 50% 0%, rgba(255,150,60,0.16), transparent 60%), linear-gradient(to top, rgba(120,45,10,0.12), transparent 45%)',
      }}
    />
  )
}
