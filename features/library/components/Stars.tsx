"use client"

function seeded(n: number) {
  const x = Math.sin(n * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

export function Stars() {
  const stars = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    x: seeded(i + 1) * 100,
    y: seeded(i + 101) * 100,
    r: seeded(i + 201) * 1.5 + 0.4,
    o: seeded(i + 301) * 0.5 + 0.15,
  }))

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.6 }}
      aria-hidden
    >
      {stars.map(s => (
        <circle
          key={s.id}
          cx={`${s.x}%`}
          cy={`${s.y}%`}
          r={s.r}
          fill="white"
          opacity={s.o}
        />
      ))}
    </svg>
  )
}
