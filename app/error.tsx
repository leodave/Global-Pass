"use client";

import { useEffect } from "react";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // TODO: Send to error tracking service (e.g. Sentry)
    console.error("[GlobalError]", error.message, error.digest);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-3xl dark:bg-red-900/30" aria-hidden="true">⚠️</div>
      <div>
        <h1 className="text-xl font-bold sm:text-2xl">Oops! Something went wrong</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm text-zinc-500">
          Don&apos;t worry — this is not your fault. Please try again, or go back to the home page.
        </p>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
        <button onClick={reset} className="w-full rounded-full bg-emerald-600 px-6 py-3 text-sm font-medium text-white hover:bg-emerald-700 active:scale-[0.98] sm:w-auto sm:py-2.5">
          Try Again
        </button>
        <a href="/home" className="w-full rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium hover:bg-zinc-50 active:scale-[0.98] sm:w-auto sm:py-2.5 dark:border-zinc-700 dark:hover:bg-zinc-900">
          Go to Home Page
        </a>
      </div>
    </div>
  );
}
