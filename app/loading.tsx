import Logo from "@/components/Logo";

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
      <div className="relative">
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-zinc-200 border-t-emerald-600 dark:border-zinc-700 dark:border-t-emerald-400" role="status" aria-label="Loading" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Logo className="h-6 w-6" />
        </div>
      </div>
      <p className="animate-pulse text-sm text-zinc-400">Loading...</p>
    </div>
  );
}
