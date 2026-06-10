export default function BookLoading() {
  return (
    <div
      className="relative min-h-screen"
      style={{ background: 'var(--color-background)' }}
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 pt-28 pb-24">
        <div className="lg:hidden mb-8 h-8 w-8 rounded-lg bg-muted animate-pulse" />

        <div className="flex flex-col lg:flex-row lg:items-start">
          <div className="hidden lg:flex flex-col items-center gap-4 self-start mr-10">
            <div className="h-8 w-8 rounded-lg bg-muted animate-pulse" />
            <div className="mt-20 h-40 w-px bg-muted animate-pulse" />
          </div>

          <div className="self-center lg:self-start shrink-0 mb-12 lg:mb-0">
            <div
              className="hidden lg:block rounded-2xl bg-muted animate-pulse shadow-2xl"
              style={{ width: 200, height: 290 }}
            />
            <div
              className="lg:hidden rounded-2xl bg-muted animate-pulse shadow-2xl"
              style={{ width: 130, height: 190 }}
            />
          </div>

          <div className="flex-1 lg:ml-16 max-w-2xl space-y-6">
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

            <div className="pt-12 space-y-4">
              <div className="h-6 w-36 rounded bg-muted animate-pulse" />
              <div className="h-20 w-full rounded-xl bg-muted animate-pulse" />
              <div className="h-16 w-full rounded-xl bg-muted animate-pulse" />
              <div className="h-16 w-5/6 rounded-xl bg-muted animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
