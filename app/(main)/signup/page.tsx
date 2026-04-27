"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { isValidEmail, isValidPassword, sanitizeInput } from "@/lib/types";
import Logo from "@/components/Logo";
import { Lock, ShieldCheck, Zap, LayoutGrid, HelpCircle, ArrowLeftRight } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const { setAuth } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const name = sanitizeInput(form.name);
    if (name.length < 2) { setError("Please enter your full name (at least 2 characters)."); return; }
    if (!isValidEmail(form.email)) { setError("Please enter a valid email address."); return; }
    const pw = isValidPassword(form.password);
    if (!pw.valid) { setError(pw.message); return; }

    setLoading(true);
    try {
      const res = await api.auth.signup({ name, email: form.email.trim(), password: form.password });
      setAuth(res.data.user, res.data.token);
      router.push("/booking");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Signup failed. Please try again or contact support.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex flex-1 items-center justify-center px-4 py-10 sm:py-16">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-violet-100 via-purple-50 to-fuchsia-100 dark:from-violet-950/30 dark:via-black dark:to-fuchsia-950/30" />
      <div className="mx-auto flex w-full max-w-4xl items-center gap-16">
        {/* Form */}
        <div className="w-full max-w-sm space-y-6">
          <div className="text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30">
              <Logo className="h-7 w-7" />
            </div>
            <h1 className="text-xl font-bold sm:text-2xl">Create Your Account</h1>
            <p className="mt-1 text-sm text-zinc-500">
              It only takes a minute. Fill in the 3 fields below to get started.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {error && (
              <div className="rounded-lg bg-red-50 p-3 dark:bg-red-900/20" role="alert">
                <p className="text-sm font-medium text-red-600">⚠️ {error}</p>
              </div>
            )}
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium">Full Name</label>
              <input id="name" type="text" placeholder="e.g. Abebe Kebede" required autoComplete="name"
                value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:py-2.5 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-emerald-400" />
              <p className="mt-1 text-xs text-zinc-400">Your first and last name</p>
            </div>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium">Email Address</label>
              <input id="email" type="email" placeholder="example@email.com" required autoComplete="email"
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:py-2.5 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-emerald-400" />
              <p className="mt-1 text-xs text-zinc-400">We&apos;ll send booking confirmations here</p>
            </div>
            <div>
              <label htmlFor="password" className="mb-1 block text-sm font-medium">Password</label>
              <div className="relative">
                <input id="password" type={showPw ? "text" : "password"} placeholder="At least 8 characters" required autoComplete="new-password" minLength={8}
                  value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full rounded-lg border border-zinc-300 px-4 py-3 pr-16 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:py-2.5 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-emerald-400" />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 px-1 py-1 text-xs text-zinc-400 hover:text-zinc-600"
                  aria-label={showPw ? "Hide password" : "Show password"}>
                  {showPw ? "Hide" : "Show"}
                </button>
              </div>
              <p className="mt-1 text-xs text-zinc-400">Must include uppercase, lowercase, and a number</p>
            </div>
            <button disabled={loading}
              className="btn-glow w-full rounded-lg bg-emerald-600 py-3.5 text-sm font-semibold text-white hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-50">
              {loading ? "Creating your account..." : "Sign Up — It's Free"}
            </button>
          </form>

          <div className="flex items-center justify-center gap-3 text-xs text-zinc-400">
            <span className="flex items-center gap-1"><Zap size={12} /> 30 sec signup</span>
            <span className="h-3 w-px bg-zinc-200 dark:bg-zinc-700" />
            <span className="flex items-center gap-1"><Lock size={12} /> Encrypted</span>
            <span className="h-3 w-px bg-zinc-200 dark:bg-zinc-700" />
            <span className="flex items-center gap-1"><ShieldCheck size={12} /> Free forever</span>
          </div>

          <p className="text-center text-sm text-zinc-500">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-emerald-600 dark:text-emerald-400">
              Log in here
            </Link>
          </p>
        </div>

        {/* Right side illustration */}
        <div className="hidden flex-1 lg:block" aria-hidden="true">
          <svg viewBox="0 0 300 340" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto w-64">
            <circle cx="150" cy="150" r="100" className="fill-violet-50 dark:fill-violet-950/20" />
            <rect x="85" y="70" width="130" height="160" rx="12" className="fill-white dark:fill-zinc-700" />
            <rect x="85" y="70" width="130" height="160" rx="12" className="stroke-violet-400 dark:stroke-violet-500" strokeWidth="2.5" fill="none" />
            <rect x="100" y="88" width="100" height="10" rx="5" className="fill-zinc-200 dark:fill-zinc-600" />
            <rect x="100" y="106" width="100" height="10" rx="5" className="fill-zinc-200 dark:fill-zinc-600" />
            <rect x="100" y="124" width="100" height="10" rx="5" className="fill-zinc-200 dark:fill-zinc-600" />
            <rect x="100" y="148" width="100" height="16" rx="8" className="fill-emerald-500" />
            <text x="150" y="160" textAnchor="middle" className="fill-white" fontSize="9" fontWeight="700" fontFamily="system-ui">SIGN UP</text>
            <rect x="100" y="172" width="100" height="8" rx="4" className="fill-violet-200 dark:fill-violet-800/30" />
            <g>
              <circle cx="80" cy="60" r="16" className="fill-emerald-400" />
              <path d="M74 60l4 4 8-8" className="stroke-white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </g>
            <g>
              <circle cx="230" cy="100" r="14" className="fill-amber-400" />
              <path d="M224 100h12M230 94v12" className="stroke-white" strokeWidth="2.5" strokeLinecap="round" />
            </g>
            <g>
              <circle cx="240" cy="180" r="12" className="fill-sky-400" />
              <path d="M234 180l4 3 8-6" className="stroke-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </g>
            <text x="150" y="280" textAnchor="middle" className="fill-zinc-400 dark:fill-zinc-500" fontSize="11" fontWeight="600" fontFamily="system-ui">Join 200+ Ethiopians</text>
            <text x="150" y="296" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400" fontSize="11" fontWeight="600" fontFamily="system-ui">making global payments</text>
            <rect x="110" y="310" width="18" height="4" rx="2" className="fill-green-500" />
            <rect x="128" y="310" width="18" height="4" rx="2" className="fill-yellow-400" />
            <rect x="146" y="310" width="18" height="4" rx="2" className="fill-red-500" />
          </svg>
          <div className="mt-4 space-y-2">
            <Link href="/home" className="flex items-center gap-2.5 rounded-lg border border-zinc-200 p-3 text-xs transition hover:border-violet-300 hover:bg-violet-50/50 dark:border-zinc-800 dark:hover:border-violet-700 dark:hover:bg-violet-950/10">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"><LayoutGrid size={14} /></span>
              <div><p className="font-medium">38+ services</p><p className="text-zinc-400">Browse what we offer</p></div>
            </Link>
            <Link href="/rate-calculator" className="flex items-center gap-2.5 rounded-lg border border-zinc-200 p-3 text-xs transition hover:border-violet-300 hover:bg-violet-50/50 dark:border-zinc-800 dark:hover:border-violet-700 dark:hover:bg-violet-950/10">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"><ArrowLeftRight size={14} /></span>
              <div><p className="font-medium">Live rates</p><p className="text-zinc-400">Check ETB exchange rates</p></div>
            </Link>
            <Link href="/support" className="flex items-center gap-2.5 rounded-lg border border-zinc-200 p-3 text-xs transition hover:border-violet-300 hover:bg-violet-50/50 dark:border-zinc-800 dark:hover:border-violet-700 dark:hover:bg-violet-950/10">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400"><HelpCircle size={14} /></span>
              <div><p className="font-medium">How it works</p><p className="text-zinc-400">Read our FAQ</p></div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
