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
      const dest = res.data.user.role === "ADMIN" ? "/admin/dashboard" : redirectTo;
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
              <Link href="/forgot-password" className="text-xs text-emerald-600 hover:underline dark:text-emerald-400">Forgot password?</Link>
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
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
