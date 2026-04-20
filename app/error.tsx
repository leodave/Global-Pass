"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="text-5xl">😕</div>
      <h1 className="text-2xl font-bold">Oops! Something went wrong</h1>
      <p className="max-w-md text-sm text-zinc-500">
        Don&apos;t worry — this is not your fault. Please try again, or go back to the home page.
      </p>
      <div className="flex gap-3">
        <button onClick={reset} className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-emerald-700">
          Try Again
        </button>
        <a href="/home" className="rounded-full border border-zinc-300 px-6 py-2.5 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900">
          Go to Home Page
        </a>
      </div>
    </div>
  );
}
