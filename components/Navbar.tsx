"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useState, useEffect, useRef, ReactNode } from "react";
import Logo from "@/components/Logo";
import { Home, LayoutGrid, ArrowLeftRight, HelpCircle, Phone, ShieldCheck, User, LogOut, Menu, X, Sun, Moon, ClipboardList, MessageCircle, Users } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const publicLinks: { href: string; label: string; icon: ReactNode }[] = [
  { href: "/home", label: "Home", icon: <Home size={16} /> },
  { href: "/booking", label: "Book Now", icon: <LayoutGrid size={16} /> },
  { href: "/rate-calculator", label: "Rates", icon: <ArrowLeftRight size={16} /> },
  { href: "/support", label: "Help", icon: <HelpCircle size={16} /> },
  { href: "/contact", label: "Contact", icon: <Phone size={16} /> },
];

const authLinks: { href: string; label: string; icon: ReactNode }[] = [
  { href: "/booking", label: "Book Now", icon: <LayoutGrid size={16} /> },
  { href: "/my-bookings", label: "My Bookings", icon: <ClipboardList size={16} /> },
];

const adminLinks: { href: string; label: string; icon: ReactNode }[] = [
  { href: "/admin/bookings", label: "Bookings", icon: <ClipboardList size={16} /> },
  { href: "/admin/payments", label: "Payments", icon: <ShieldCheck size={16} /> },
  { href: "/admin/messages", label: "Messages", icon: <MessageCircle size={16} /> },
  { href: "/admin/users", label: "Users", icon: <Users size={16} /> },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const { theme, setTheme } = useTheme();

  const links = user ? (user.role === "ADMIN" ? adminLinks : authLinks) : publicLinks;

  return (
    <nav ref={menuRef} className={`sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur transition-all duration-300 dark:border-zinc-800 dark:bg-black/80 ${scrolled ? "py-0 shadow-sm" : "py-1"}`} role="navigation" aria-label="Main navigation">
      <div className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-300 ${scrolled ? "h-12 sm:h-13" : "h-14 sm:h-16"}`}>
        <div className="flex items-center gap-6">
          <Link href="/home" className="flex items-center gap-1.5 text-lg font-bold tracking-tight sm:gap-2 sm:text-xl" aria-label="Global Pass home">
            <span className="text-emerald-600 dark:text-emerald-400">Global</span>
            <Logo className="h-6 w-6 sm:h-7 sm:w-7" />
            <span>Pass</span>
          </Link>
          <span className="hidden h-5 w-px bg-zinc-200 lg:block dark:bg-zinc-700" />
          <span className="hidden text-xs text-zinc-400 lg:block">Trusted payment gateway for Ethiopians</span>
        </div>

        {/* Desktop */}
        <div className="hidden items-center gap-5 text-sm md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href}
              className={`flex items-center gap-1.5 py-2 transition-colors hover:text-emerald-600 dark:hover:text-emerald-400 ${pathname === link.href ? "font-semibold text-emerald-600 dark:text-emerald-400" : ""}`}
              aria-current={pathname === link.href ? "page" : undefined}>
              <span aria-hidden="true">{link.icon}</span> {link.label}
            </Link>
          ))}
          {user ? (
            <div className="flex items-center gap-3">
              <Link href="/profile"
                className={`flex items-center gap-1.5 py-2 transition-colors hover:text-emerald-600 dark:hover:text-emerald-400 ${pathname === "/profile" ? "font-semibold text-emerald-600 dark:text-emerald-400" : ""}`}
                aria-current={pathname === "/profile" ? "page" : undefined}>
                <User size={16} aria-hidden="true" /> My Account
              </Link>
              <button onClick={logout} className="rounded-full bg-emerald-600 px-4 py-2 text-white transition-colors hover:bg-emerald-700">
                Log Out
              </button>
              <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-100 dark:hover:bg-zinc-800"
                aria-label="Toggle dark mode">
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login" className="rounded-full bg-emerald-600 px-5 py-2 text-white transition-colors hover:bg-emerald-700">
                Log In / Sign Up
              </Link>
              <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-100 dark:hover:bg-zinc-800"
                aria-label="Toggle dark mode">
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>
          )}
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg md:hidden active:bg-zinc-100 dark:active:bg-zinc-800"
          aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-menu">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div id="mobile-menu"
        className={`overflow-hidden transition-all duration-200 ease-in-out md:hidden ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
        role="menu">
        <div className="flex flex-col gap-1 border-t border-zinc-200 px-4 py-3 dark:border-zinc-800">
          {links.map((link) => (
            <Link key={link.href} href={link.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-base active:bg-zinc-100 dark:active:bg-zinc-800 ${pathname === link.href ? "font-semibold text-emerald-600 dark:text-emerald-400" : ""}`}
              role="menuitem" aria-current={pathname === link.href ? "page" : undefined}>
              {link.icon} {link.label}
            </Link>
          ))}
          {user ? (
            <>
              {user.role === "ADMIN" && (
                <Link href="/admin/bookings" className="flex items-center gap-3 rounded-lg px-3 py-3 text-base active:bg-zinc-100 dark:active:bg-zinc-800" role="menuitem">
                  <ShieldCheck size={18} /> Admin Bookings
                </Link>
              )}
              <Link href="/profile" className="flex items-center gap-3 rounded-lg px-3 py-3 text-base active:bg-zinc-100 dark:active:bg-zinc-800" role="menuitem">
                <User size={18} /> My Account
              </Link>
              <button onClick={logout} className="flex items-center gap-3 rounded-lg px-3 py-3 text-base text-red-600 active:bg-red-50 dark:active:bg-red-900/20" role="menuitem">
                <LogOut size={18} /> Log Out
              </button>
              <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-base text-zinc-500 active:bg-zinc-100 dark:active:bg-zinc-800" role="menuitem">
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                {theme === "dark" ? "Light Mode" : "Dark Mode"}
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="mt-2 flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-3 text-base font-semibold text-white active:bg-emerald-700" role="menuitem">
                Log In / Sign Up
              </Link>
              <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-base text-zinc-500 active:bg-zinc-100 dark:active:bg-zinc-800" role="menuitem">
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                {theme === "dark" ? "Light Mode" : "Dark Mode"}
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
