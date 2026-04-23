"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useState, useEffect, useRef } from "react";
import Logo from "@/components/Logo";

const publicLinks = [
  { href: "/home", label: "Home", icon: "🏠" },
  { href: "/booking", label: "Services", icon: "📋" },
  { href: "/rate-calculator", label: "Rates", icon: "💱" },
  { href: "/support", label: "Help", icon: "❓" },
  { href: "/contact", label: "Contact", icon: "📞" },
];

const authLinks = [
  { href: "/booking", label: "Services", icon: "📋" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [menuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <nav ref={menuRef} className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-black/80" role="navigation" aria-label="Main navigation">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16">
        <div className="flex items-center gap-6">
          <Link href="/home" className="flex items-center gap-1.5 text-lg font-bold tracking-tight sm:gap-2 sm:text-xl" aria-label="Global Pass home">
            <span className="text-emerald-600 dark:text-emerald-400">Global</span>
            <Logo className="h-6 w-6 sm:h-7 sm:w-7" />
            <span>Pass</span>
          </Link>
          <span className="hidden h-5 w-px bg-zinc-200 lg:block dark:bg-zinc-700" />
          <span className="hidden text-xs text-zinc-400 lg:block">🇪🇹 Trusted payment gateway for Ethiopians</span>
        </div>

        {/* Desktop */}
        <div className="hidden items-center gap-5 text-sm md:flex">
          {(user ? authLinks : publicLinks).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-1.5 py-2 transition-colors hover:text-emerald-600 dark:hover:text-emerald-400 ${pathname === link.href ? "font-semibold text-emerald-600 dark:text-emerald-400" : ""}`}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              <span aria-hidden="true">{link.icon}</span> {link.label}
            </Link>
          ))}
          {user ? (
            <div className="flex items-center gap-3">
              {user.role === "ADMIN" && (
                <Link
                  href="/admin/payments"
                  className={`flex items-center gap-1.5 py-2 transition-colors hover:text-emerald-600 dark:hover:text-emerald-400 ${pathname.startsWith("/admin") ? "font-semibold text-emerald-600 dark:text-emerald-400" : ""}`}
                  aria-current={pathname.startsWith("/admin") ? "page" : undefined}
                >
                  <span aria-hidden="true">🛡️</span> Admin
                </Link>
              )}
              <Link
                href="/profile"
                className={`flex items-center gap-1.5 py-2 transition-colors hover:text-emerald-600 dark:hover:text-emerald-400 ${pathname === "/profile" ? "font-semibold text-emerald-600 dark:text-emerald-400" : ""}`}
                aria-current={pathname === "/profile" ? "page" : undefined}
              >
                <span aria-hidden="true">👤</span> My Account
              </Link>
              <button onClick={logout} className="rounded-full bg-emerald-600 px-4 py-2 text-white transition-colors hover:bg-emerald-700">
                Log Out
              </button>
            </div>
          ) : (
            <Link href="/login" className="rounded-full bg-emerald-600 px-5 py-2 text-white transition-colors hover:bg-emerald-700">
              Log In / Sign Up
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg md:hidden active:bg-zinc-100 dark:active:bg-zinc-800"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu - slide down */}
      <div
        id="mobile-menu"
        className={`overflow-hidden transition-all duration-200 ease-in-out md:hidden ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
        role="menu"
      >
        <div className="flex flex-col gap-1 border-t border-zinc-200 px-4 py-3 dark:border-zinc-800">
          {(user ? authLinks : publicLinks).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-base active:bg-zinc-100 dark:active:bg-zinc-800 ${pathname === link.href ? "font-semibold text-emerald-600 dark:text-emerald-400" : ""}`}
              role="menuitem"
              aria-current={pathname === link.href ? "page" : undefined}
            >
              <span aria-hidden="true">{link.icon}</span> {link.label}
            </Link>
          ))}
          {user ? (
            <>
              {user.role === "ADMIN" && (
                <Link href="/admin/payments" className="flex items-center gap-3 rounded-lg px-3 py-3 text-base active:bg-zinc-100 dark:active:bg-zinc-800" role="menuitem">
                  <span aria-hidden="true">🛡️</span> Admin
                </Link>
              )}
              <Link href="/profile" className="flex items-center gap-3 rounded-lg px-3 py-3 text-base active:bg-zinc-100 dark:active:bg-zinc-800" role="menuitem">
                <span aria-hidden="true">👤</span> My Account
              </Link>
              <button onClick={logout} className="flex items-center gap-3 rounded-lg px-3 py-3 text-base text-red-600 active:bg-red-50 dark:active:bg-red-900/20" role="menuitem">
                <span aria-hidden="true">🚪</span> Log Out
              </button>
            </>
          ) : (
            <Link href="/login" className="mt-2 flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-3 text-base font-semibold text-white active:bg-emerald-700" role="menuitem">
              Log In / Sign Up
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
