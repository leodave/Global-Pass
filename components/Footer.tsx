import Link from "next/link";
import Logo from "@/components/Logo";
import { Home, LayoutGrid, HelpCircle, Phone, User, MessageCircle, Send, Mail } from "lucide-react";

const publicLinks = [
  { href: "/home", label: "Home", icon: <Home size={14} /> },
  { href: "/booking", label: "Services", icon: <LayoutGrid size={14} /> },
  { href: "/support", label: "Help", icon: <HelpCircle size={14} /> },
  { href: "/contact", label: "Contact", icon: <Phone size={14} /> },
];

const authLinks = [
  { href: "/booking", label: "Services", icon: <LayoutGrid size={14} /> },
  { href: "/profile", label: "My Account", icon: <User size={14} /> },
];

const socialLinks = [
  { href: "https://wa.me/34623294239", label: "WhatsApp", icon: <MessageCircle size={14} /> },
  { href: "https://t.me/+34623294239", label: "Telegram", icon: <Send size={14} /> },
  { href: "https://mail.google.com/mail/?fs=1&to=globalpass1252@gmail.com", label: "Email", icon: <Mail size={14} /> },
];

export default function Footer({ isLoggedIn = false }: { isLoggedIn?: boolean }) {
  const links = isLoggedIn ? authLinks : publicLinks;

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800" role="contentinfo">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
        <div className="grid gap-8 text-center sm:grid-cols-3 sm:text-left">
          <div>
            <p className="flex items-center gap-1.5 font-semibold"><span className="text-emerald-600">Global</span><Logo className="h-5 w-5" /><span>Pass</span></p>
            <p className="mt-1 text-sm text-zinc-500">Your trusted gateway for global payments</p>
            <div className="mt-3 flex items-center gap-2 text-xs text-zinc-400">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-500" />
              Available 24/7
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-zinc-500 sm:justify-start">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="flex items-center gap-1.5 py-1 hover:text-emerald-600 dark:hover:text-emerald-400">
                {link.icon} {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex justify-center gap-5 sm:justify-end" aria-label="Social links">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-zinc-500 hover:text-emerald-600" aria-label={link.label}>
                {link.icon}
                <span className="hidden sm:inline">{link.label}</span>
              </a>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-zinc-400 sm:text-sm">
          © {new Date().getFullYear()} Global Pass. All rights reserved.
          <span className="mx-2">·</span>
          <Link href="/terms" className="hover:text-emerald-600 dark:hover:text-emerald-400">Terms</Link>
          <span className="mx-2">·</span>
          <Link href="/privacy" className="hover:text-emerald-600 dark:hover:text-emerald-400">Privacy</Link>
        </p>
      </div>
    </footer>
  );
}
