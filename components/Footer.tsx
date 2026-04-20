import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 sm:flex-row sm:justify-between">
        <div>
          <p className="font-semibold"><span className="text-emerald-600">Global</span> Pass</p>
          <p className="mt-1 text-sm text-zinc-500">Bridging Africa & Europe</p>
        </div>
        <div className="flex gap-6 text-sm text-zinc-500">
          <Link href="/home" className="hover:text-zinc-900 dark:hover:text-white">Home</Link>
          <Link href="/booking" className="hover:text-zinc-900 dark:hover:text-white">Services</Link>
          <Link href="/support" className="hover:text-zinc-900 dark:hover:text-white">Support</Link>
        </div>
        <p className="text-sm text-zinc-400">© {new Date().getFullYear()} Global Pass</p>
      </div>
    </footer>
  );
}
