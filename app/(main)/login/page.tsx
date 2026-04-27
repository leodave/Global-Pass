"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { isValidEmail } from "@/lib/types";
import Logo from "@/components/Logo";
import { Lock, ShieldCheck, HelpCircle, Headphones, UserPlus } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/booking";
  const { setAuth } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!isValidEmail(form.email)) { setError("Please enter a valid email address."); return; }
    setLoading(true);
    try {
      const res = await api.auth.login(form);
      setAuth(res.data.user, res.data.token);
      const dest = res.data.user.role === "ADMIN" ? "/admin/bookings" : redirectTo;
      router.push(dest);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Login failed. Please check your email and password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex flex-1 items-center justify-center px-4 py-10 sm:py-16">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 dark:from-sky-950/30 dark:via-black dark:to-indigo-950/30" />
      <div className="mx-auto flex w-full max-w-4xl items-center gap-16">

      {/* Left side illustration — only on lg+ */}
      <div className="hidden flex-1 lg:block" aria-hidden="true">
        <svg viewBox="0 0 300 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto w-64">
          <circle cx="150" cy="140" r="100" className="fill-emerald-50 dark:fill-emerald-950/20" />
          <rect x="90" y="90" width="120" height="80" rx="10" className="fill-white dark:fill-zinc-700" />
          <rect x="90" y="90" width="120" height="80" rx="10" className="stroke-sky-400 dark:stroke-sky-500" strokeWidth="2.5" fill="none" />
          <rect x="100" y="100" width="100" height="60" rx="4" className="fill-sky-50 dark:fill-sky-900/30" />
          <rect x="108" y="110" width="40" height="5" rx="2.5" className="fill-emerald-500" />
          <rect x="108" y="120" width="70" height="4" rx="2" className="fill-zinc-300 dark:fill-zinc-500" />
          <rect x="108" y="128" width="55" height="4" rx="2" className="fill-zinc-300 dark:fill-zinc-500" />
          <rect x="108" y="140" width="84" height="12" rx="6" className="fill-emerald-500" />
          <text x="150" y="150" textAnchor="middle" className="fill-white" fontSize="8" fontWeight="700" fontFamily="system-ui">LOG IN</text>
          <rect x="80" y="170" width="140" height="8" rx="4" className="fill-zinc-200 dark:fill-zinc-600" />
          <circle cx="150" cy="60" r="28" className="fill-amber-400 dark:fill-amber-500" />
          <circle cx="150" cy="60" r="28" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2" fill="none" />
          <circle cx="142" cy="58" r="3" className="fill-zinc-800" />
          <circle cx="158" cy="58" r="3" className="fill-zinc-800" />
          <path d="M144 67c2 3 10 3 12 0" className="stroke-zinc-700" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M130 55c0-14 9-24 20-24s20 10 20 24" className="fill-zinc-900 dark:fill-zinc-200" />
          <circle cx="100" cy="220" r="6" className="fill-emerald-400/30" />
          <circle cx="200" cy="210" r="4" className="fill-sky-400/30" />
          <circle cx="120" cy="250" r="5" className="fill-amber-400/30" />
          <text x="150" y="280" textAnchor="middle" className="fill-zinc-400 dark:fill-zinc-500" fontSize="11" fontWeight="600" fontFamily="system-ui">Welcome back to</text>
          <text x="150" y="296" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400" fontSize="13" fontWeight="800" fontFamily="system-ui">Global Pass</text>
        </svg>
        <div className="mt-4 space-y-2">
          <Link href="/signup" className="flex items-center gap-2.5 rounded-lg border border-zinc-200 p-3 text-xs transition hover:border-emerald-300 hover:bg-emerald-50/50 dark:border-zinc-800 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/10">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"><UserPlus size={14} /></span>
            <div><p className="font-medium">New here?</p><p className="text-zinc-400">Create a free account</p></div>
          </Link>
          <Link href="/support" className="flex items-center gap-2.5 rounded-lg border border-zinc-200 p-3 text-xs transition hover:border-emerald-300 hover:bg-emerald-50/50 dark:border-zinc-800 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/10">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"><HelpCircle size={14} /></span>
            <div><p className="font-medium">Need help?</p><p className="text-zinc-400">Check our FAQ</p></div>
          </Link>
          <Link href="/contact" className="flex items-center gap-2.5 rounded-lg border border-zinc-200 p-3 text-xs transition hover:border-emerald-300 hover:bg-emerald-50/50 dark:border-zinc-800 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/10">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400"><Headphones size={14} /></span>
            <div><p className="font-medium">Contact support</p><p className="text-zinc-400">WhatsApp, Telegram, Email</p></div>
          </Link>
        </div>
      </div>

      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30">
            <Logo className="h-7 w-7" />
          </div>
          <h1 className="text-xl font-bold sm:text-2xl">Welcome Back</h1>
          <p className="mt-1 text-sm text-zinc-500">
            Enter your email and password to access your account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {error && (
            <div className="rounded-lg bg-red-50 p-3 dark:bg-red-900/20" role="alert">
              <p className="text-sm font-medium text-red-600">⚠️ {error}</p>
            </div>
          )}

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">Email Address</label>
            <input
              id="email" type="email" placeholder="example@email.com" required autoComplete="email"
              value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:py-2.5 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-emerald-400"
            />
            <p className="mt-1 text-xs text-zinc-400">The email you used when signing up</p>
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium">Password</label>
            <div className="relative">
              <input
                id="password" type={showPw ? "text" : "password"} placeholder="Enter your password" required autoComplete="current-password"
                value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 pr-16 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:py-2.5 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-emerald-400"
              />
              <button type="button" onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 px-1 py-1 text-xs text-zinc-400 hover:text-zinc-600"
                aria-label={showPw ? "Hide password" : "Show password"}>
                {showPw ? "Hide" : "Show"}
              </button>
            </div>
            <div className="mt-1 text-right">
              <Link href="/contact" className="text-xs text-emerald-600 hover:underline dark:text-emerald-400">Forgot password?</Link>
            </div>
          </div>

          <button disabled={loading}
            className="btn-glow w-full rounded-lg bg-emerald-600 py-3.5 text-sm font-semibold text-white hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-50">
            {loading ? "Logging in — please wait..." : "Log In"}
          </button>
        </form>

        <p className="text-center text-sm text-zinc-500">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-medium text-emerald-600 dark:text-emerald-400">
            Sign up
          </Link>
        </p>

        <div className="flex items-center justify-center gap-4 pt-2 text-xs text-zinc-400">
          <span className="flex items-center gap-1"><Lock size={12} /> Secure login</span>
          <span className="h-3 w-px bg-zinc-200 dark:bg-zinc-700" />
          <span className="flex items-center gap-1"><ShieldCheck size={12} /> Data protected</span>
        </div>
      </div>

      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
