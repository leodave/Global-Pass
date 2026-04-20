import Link from "next/link";
import Logo from "@/components/Logo";

const footerLinks = [
  { href: "/home", label: "Home", icon: "🏠" },
  { href: "/booking", label: "Services", icon: "📋" },
  { href: "/support", label: "Help", icon: "❓" },
  { href: "/contact", label: "Contact", icon: "📞" },
];

const socialLinks = [
  { href: "https://wa.me/251900000000", label: "WhatsApp", icon: "💬" },
  { href: "https://t.me/globalpass", label: "Telegram", icon: "✈️" },
  { href: "mailto:support@globalpass.com", label: "Email", icon: "📧" },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800" role="contentinfo">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
        <div className="grid gap-8 text-center sm:grid-cols-3 sm:text-left">
          <div>
            <p className="flex items-center gap-1.5 font-semibold"><span className="text-emerald-600">Global</span><Logo className="h-5 w-5" /><span>Pass</span></p>
            <p className="mt-1 text-sm text-zinc-500">Your trusted gateway for global payments</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-zinc-500 sm:justify-start">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="py-1 hover:text-emerald-600 dark:hover:text-emerald-400">
                <span aria-hidden="true">{link.icon}</span> {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex justify-center gap-5 sm:justify-end" aria-label="Social links">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-zinc-500 hover:text-emerald-600"
                aria-label={link.label}
              >
                <span aria-hidden="true">{link.icon}</span>
                <span className="hidden sm:inline">{link.label}</span>
              </a>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-zinc-400 sm:text-sm">© {new Date().getFullYear()} Global Pass. All rights reserved.</p>
      </div>
    </footer>
  );
}
