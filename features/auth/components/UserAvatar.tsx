function hashColor(str: string): string {
  let hash = 0;
  for (const ch of str) hash = ch.charCodeAt(0) + ((hash << 5) - hash);
  return `hsl(${Math.abs(hash) % 360}, 55%, 45%)`;
}

export function UserAvatar({ username, size = 8 }: { username: string; size?: number }) {
  const initial = username?.[0]?.toUpperCase() ?? '?';
  return (
    <div
      style={{ background: hashColor(username || '?'), width: `${size * 4}px`, height: `${size * 4}px` }}
      className="rounded-full flex items-center justify-center text-white font-semibold text-sm shrink-0"
      aria-label={username}
    >
      {initial}
    </div>
  );
}
