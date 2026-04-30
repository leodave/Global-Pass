"use client";

import { useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { isValidEmail } from "@/lib/types";
import Logo from "@/components/Logo";
import { Mail, ArrowLeft } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!isValidEmail(email)) { setError("Please enter a valid email address."); return; }
    setLoading(true);
    try {
      await api.auth.forgotPassword(email);
      setSent(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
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
          <h1 className="text-xl font-bold sm:text-2xl">Forgot Password</h1>
          <p className="mt-1 text-sm text-zinc-500">
            Enter your email and we&apos;ll send you a reset link
          </p>
        </div>

        {sent ? (
          <div className="space-y-4">
            <div className="rounded-lg bg-emerald-50 p-4 dark:bg-emerald-900/20">
              <div className="flex items-center gap-2">
                <Mail size={18} className="text-emerald-600" />
                <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">Check your email</p>
              </div>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                If an account exists for <span className="font-medium">{email}</span>, we&apos;ve sent a password reset link. Check your inbox and spam folder.
              </p>
            </div>
            <Link href="/login" className="flex items-center justify-center gap-1 text-sm font-medium text-emerald-600 hover:underline dark:text-emerald-400">
              <ArrowLeft size={14} /> Back to login
            </Link>
          </div>
        ) : (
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
                value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:py-2.5 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-emerald-400"
              />
            </div>

            <button disabled={loading}
              className="btn-glow w-full rounded-lg bg-emerald-600 py-3.5 text-sm font-semibold text-white hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-50">
              {loading ? "Sending..." : "Send Reset Link"}
            </button>

            <Link href="/login" className="flex items-center justify-center gap-1 text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300">
              <ArrowLeft size={14} /> Back to login
            </Link>
          </form>
        )}
      </div>
    </div>
  );
}
