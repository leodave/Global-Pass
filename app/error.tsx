"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="text-sm text-zinc-500">{error.message}</p>
      <button onClick={reset} className="rounded-full bg-zinc-900 px-6 py-2 text-sm text-white hover:bg-zinc-700 dark:bg-white dark:text-black">
        Try Again
      </button>
    </div>
  );
}
