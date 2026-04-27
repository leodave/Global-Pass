import Link from "next/link";
import { NotFoundIllustration } from "@/components/Illustrations";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 px-4 text-center">
      <NotFoundIllustration className="h-32 w-32" />
      <div>
        <h1 className="text-3xl font-bold sm:text-4xl">Page Not Found</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm text-zinc-500">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </p>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
        <Link href="/home" className="w-full rounded-full bg-emerald-600 px-6 py-3 text-sm font-medium text-white hover:bg-emerald-700 active:scale-[0.98] sm:w-auto sm:py-2.5">
          Go to Home Page
        </Link>
        <Link href="/support" className="w-full rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium hover:bg-zinc-50 active:scale-[0.98] sm:w-auto sm:py-2.5 dark:border-zinc-700 dark:hover:bg-zinc-900">
          Get Help
        </Link>
      </div>
    </div>
  );
}
