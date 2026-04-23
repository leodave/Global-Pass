export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800 ${className}`} />;
}

export function ServiceCardSkeleton() {
  return (
    <div className="rounded-xl border border-zinc-200 p-4 sm:p-5 dark:border-zinc-800">
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="mt-2 h-4 w-full" />
      <Skeleton className="mt-1 h-4 w-2/3" />
      <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800">
        <div>
          <Skeleton className="h-3 w-10" />
          <Skeleton className="mt-1 h-6 w-20" />
        </div>
        <Skeleton className="h-10 w-28 rounded-full" />
      </div>
    </div>
  );
}

export function PaymentCardSkeleton() {
  return (
    <div className="rounded-xl border border-zinc-200 p-4 sm:p-5 dark:border-zinc-800">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-5 w-16 rounded-full" />
          </div>
          <Skeleton className="mt-2 h-4 w-40" />
          <Skeleton className="mt-1 h-3 w-28" />
        </div>
        <Skeleton className="h-10 w-32 rounded-lg" />
      </div>
    </div>
  );
}

export function RateCardSkeleton() {
  return (
    <div className="rounded-xl border border-zinc-200 p-3 text-center dark:border-zinc-800">
      <Skeleton className="mx-auto h-7 w-7 rounded-full" />
      <Skeleton className="mx-auto mt-2 h-3 w-8" />
      <Skeleton className="mx-auto mt-2 h-4 w-14" />
    </div>
  );
}
