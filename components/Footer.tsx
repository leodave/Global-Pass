import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-semibold"><span className="text-emerald-600">Global</span> Pass</p>
            <p className="mt-1 text-sm text-zinc-500">Your trusted gateway for global payments</p>
          </div>

          <div className="flex gap-6 text-sm text-zinc-500">
            <Link href="/home" className="hover:text-emerald-600 dark:hover:text-emerald-400">🏠 Home</Link>
            <Link href="/booking" className="hover:text-emerald-600 dark:hover:text-emerald-400">📋 Services</Link>
            <Link href="/support" className="hover:text-emerald-600 dark:hover:text-emerald-400">❓ Help</Link>
            <Link href="/contact" className="hover:text-emerald-600 dark:hover:text-emerald-400">📞 Contact</Link>
          </div>

          <div className="flex gap-4 text-sm">
            <a href="https://wa.me/251900000000" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-emerald-600" title="WhatsApp">💬</a>
            <a href="https://t.me/globalpass" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-emerald-600" title="Telegram">✈️</a>
            <a href="mailto:support@globalpass.com" className="text-zinc-500 hover:text-emerald-600" title="Email">📧</a>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-zinc-400">© {new Date().getFullYear()} Global Pass</p>
      </div>
    </footer>
  );
}
