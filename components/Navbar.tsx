"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useState } from "react";

const navLinks = [
  { href: "/home", label: "Home", icon: "🏠" },
  { href: "/booking", label: "Services", icon: "📋" },
  { href: "/support", label: "Help", icon: "❓" },
  { href: "/contact", label: "Contact", icon: "📞" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-black/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/home" className="text-xl font-bold tracking-tight">
          <span className="text-emerald-600 dark:text-emerald-400">Global</span> Pass
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-5 text-sm md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="flex items-center gap-1.5 hover:text-emerald-600 dark:hover:text-emerald-400">
              <span>{link.icon}</span> {link.label}
            </Link>
          ))}
          {user ? (
            <div className="flex items-center gap-3">
              <Link href="/profile" className="flex items-center gap-1.5 hover:text-emerald-600 dark:hover:text-emerald-400">
                <span>👤</span> My Account
              </Link>
              <button onClick={logout} className="rounded-full bg-emerald-600 px-4 py-1.5 text-white hover:bg-emerald-700">
                Log Out
              </button>
            </div>
          ) : (
            <Link href="/login" className="rounded-full bg-emerald-600 px-5 py-2 text-white hover:bg-emerald-700">
              Log In / Sign Up
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden" aria-label="Toggle menu">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="flex flex-col gap-4 border-t border-zinc-200 px-4 py-4 text-sm md:hidden dark:border-zinc-800">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="flex items-center gap-2 text-base">
              <span>{link.icon}</span> {link.label}
            </Link>
          ))}
          {user ? (
            <>
              <Link href="/profile" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 text-base">
                <span>👤</span> My Account
              </Link>
              <button onClick={logout} className="flex items-center gap-2 text-base text-red-600">
                <span>🚪</span> Log Out
              </button>
            </>
          ) : (
            <Link href="/login" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 text-base font-medium text-emerald-600">
              <span>🔑</span> Log In / Sign Up
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
