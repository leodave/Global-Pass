import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="text-5xl">🔍</div>
      <h1 className="text-4xl font-bold">Page Not Found</h1>
      <p className="max-w-md text-sm text-zinc-500">
        The page you&apos;re looking for doesn&apos;t exist or may have been moved. Try going back to the home page.
      </p>
      <div className="flex gap-3">
        <Link href="/home" className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-emerald-700">
          Go to Home Page
        </Link>
        <Link href="/support" className="rounded-full border border-zinc-300 px-6 py-2.5 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900">
          Get Help
        </Link>
      </div>
    </div>
  );
}
