export function BookGridCardSkeleton() {
  return (
    <div>
      <div className="aspect-2/3 rounded-xl bg-muted animate-pulse" />
      <div className="mt-2.5 px-0.5 space-y-1.5">
        <div className="h-3.5 w-full rounded bg-muted animate-pulse" />
        <div className="h-3.5 w-3/4 rounded bg-muted animate-pulse" />
        <div className="h-3 w-1/2 rounded bg-muted animate-pulse" />
        <div className="h-3 w-1/3 rounded bg-muted animate-pulse" />
      </div>
    </div>
  );
}
