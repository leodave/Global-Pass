"use client";

export default function MainError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-24 w-24" aria-hidden="true">
        <circle cx="60" cy="60" r="40" className="fill-amber-50 dark:fill-amber-950/20" />
        <circle cx="60" cy="60" r="40" className="stroke-amber-300 dark:stroke-amber-700" strokeWidth="2" fill="none" />
        <path d="M60 38v28" className="stroke-amber-400 dark:stroke-amber-500" strokeWidth="3" strokeLinecap="round" />
        <circle cx="60" cy="78" r="3" className="fill-amber-400 dark:fill-amber-500" />
      </svg>
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="max-w-md text-sm text-zinc-500">
        {error.message || "An unexpected error occurred. Please try again."}
      </p>
      <div className="flex gap-3">
        <button onClick={reset} className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-emerald-700">
          Try Again
        </button>
        <a href="/home" className="rounded-full border border-zinc-300 px-6 py-2.5 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900">
          Go Home
        </a>
      </div>
    </div>
  );
}
