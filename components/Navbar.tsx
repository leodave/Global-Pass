"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-black/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/home" className="text-xl font-bold tracking-tight">
          Global Pass
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-6 text-sm md:flex">
          <Link href="/home" className="hover:text-zinc-600 dark:hover:text-zinc-300">Home</Link>
          <Link href="/booking" className="hover:text-zinc-600 dark:hover:text-zinc-300">Booking</Link>
          <Link href="/payments" className="hover:text-zinc-600 dark:hover:text-zinc-300">Payments</Link>
          <Link href="/support" className="hover:text-zinc-600 dark:hover:text-zinc-300">Support</Link>
          {user ? (
            <div className="flex items-center gap-4">
              <Link href="/profile" className="hover:text-zinc-600 dark:hover:text-zinc-300">Profile</Link>
              <button onClick={logout} className="rounded-full bg-zinc-900 px-4 py-1.5 text-white hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200">
                Logout
              </button>
            </div>
          ) : (
            <Link href="/login" className="rounded-full bg-zinc-900 px-4 py-1.5 text-white hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200">
              Login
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
        <div className="flex flex-col gap-3 border-t border-zinc-200 px-4 py-4 text-sm md:hidden dark:border-zinc-800">
          <Link href="/home" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/booking" onClick={() => setMenuOpen(false)}>Booking</Link>
          <Link href="/payments" onClick={() => setMenuOpen(false)}>Payments</Link>
          <Link href="/support" onClick={() => setMenuOpen(false)}>Support</Link>
          {user ? (
            <>
              <Link href="/profile" onClick={() => setMenuOpen(false)}>Profile</Link>
              <button onClick={logout} className="text-left text-red-600">Logout</button>
            </>
          ) : (
            <Link href="/login" onClick={() => setMenuOpen(false)}>Login</Link>
          )}
        </div>
      )}
    </nav>
  );
}
