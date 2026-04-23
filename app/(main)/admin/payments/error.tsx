"use client";

import Link from "next/link";

export default function AdminPaymentsError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <div className="text-5xl">🛡️</div>
      <h1 className="text-2xl font-bold">Admin panel error</h1>
      <p className="max-w-md text-sm text-zinc-500">{error.message || "Something went wrong loading the admin panel."}</p>
      <div className="flex gap-3">
        <button onClick={reset} className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-emerald-700">Try Again</button>
        <Link href="/booking" className="rounded-full border border-zinc-300 px-6 py-2.5 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900">Back to Services</Link>
      </div>
    </div>
  );
}
