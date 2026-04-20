export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-zinc-200 border-t-emerald-600 dark:border-zinc-700 dark:border-t-emerald-400" role="status" aria-label="Loading" />
      <p className="animate-pulse text-sm text-zinc-400">Loading...</p>
    </div>
  );
}
