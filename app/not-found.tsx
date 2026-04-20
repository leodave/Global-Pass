import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-zinc-500">Page not found</p>
      <Link href="/home" className="rounded-full bg-zinc-900 px-6 py-2 text-sm text-white hover:bg-zinc-700 dark:bg-white dark:text-black">
        Go Home
      </Link>
    </div>
  );
}
