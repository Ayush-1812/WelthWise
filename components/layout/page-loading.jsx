/**
 * Skeleton shown while a signed-in page streams in: a title bar, a row of
 * stat cards and two content cards, in the shapes the real page will take.
 */
export function PageLoading({ label = "Loading" }) {
  return (
    <div className="animate-pulse" role="status" aria-label={label}>
      <div className="mb-6 space-y-2">
        <div className="h-7 w-56 rounded-md bg-surface-2" />
        <div className="h-4 w-80 max-w-full rounded-md bg-surface-2" />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-[104px] rounded-lg border bg-card" />
        ))}
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="h-72 rounded-lg border bg-card" />
        <div className="h-72 rounded-lg border bg-card" />
      </div>
      <span className="sr-only">{label}…</span>
    </div>
  );
}
