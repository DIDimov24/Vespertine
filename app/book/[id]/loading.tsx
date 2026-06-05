export default function BookLoading() {
  return (
    <div
      className="relative min-h-screen flex flex-col"
      style={{ background: 'var(--color-background)' }}
    >
      <div className="relative z-10 flex items-center min-h-screen px-6 md:px-16 pt-28 pb-16">
        <div className="hidden lg:flex flex-col items-center gap-4 mr-8 self-stretch justify-between py-8">
          <div className="h-8 w-8 rounded-lg bg-muted animate-pulse" />
          <div className="w-px flex-1 bg-muted animate-pulse" />
          <div className="h-4 w-4 rounded bg-muted animate-pulse" />
        </div>

        <div className="shrink-0">
          <div
            className="rounded-2xl bg-muted animate-pulse shadow-2xl"
            style={{ width: 200, height: 300 }}
          />
        </div>

        <div className="flex-1 ml-12 md:ml-20 space-y-6 max-w-xl">
          <div className="h-3 w-32 rounded bg-muted animate-pulse" />

          <div className="space-y-2 mt-4">
            <div className="h-12 w-full rounded-lg bg-muted animate-pulse" />
            <div className="h-12 w-4/5 rounded-lg bg-muted animate-pulse" />
          </div>

          <div className="h-6 w-48 rounded bg-muted animate-pulse" />

          <div className="h-px w-12 bg-muted animate-pulse" />

          <div className="space-y-2">
            <div className="h-4 w-full rounded bg-muted animate-pulse" />
            <div className="h-4 w-full rounded bg-muted animate-pulse" />
            <div className="h-4 w-5/6 rounded bg-muted animate-pulse" />
            <div className="h-4 w-4/5 rounded bg-muted animate-pulse" />
          </div>

          <div className="h-4 w-56 rounded bg-muted animate-pulse" />
          <div className="h-3 w-20 rounded bg-muted animate-pulse" />

          <div className="flex flex-wrap gap-3">
            <div className="h-10 w-32 rounded-xl bg-muted animate-pulse" />
            <div className="h-10 w-28 rounded-xl bg-muted animate-pulse" />
            <div className="h-10 w-24 rounded-xl bg-muted animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
