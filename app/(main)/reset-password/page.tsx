"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import Logo from "@/components/Logo";
import { CheckCircle, ArrowLeft } from "lucide-react";

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!token) { setError("Invalid or missing reset token."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (password !== confirm) { setError("Passwords do not match."); return; }
    setLoading(true);
    try {
      await api.auth.resetPassword(token, password);
      setSuccess(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to reset password. The link may have expired.");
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
          <h1 className="text-xl font-bold sm:text-2xl">Reset Password</h1>
          <p className="mt-1 text-sm text-zinc-500">Enter your new password</p>
        </div>

        {success ? (
          <div className="space-y-4">
            <div className="rounded-lg bg-emerald-50 p-4 dark:bg-emerald-900/20">
              <div className="flex items-center gap-2">
                <CheckCircle size={18} className="text-emerald-600" />
                <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">Password reset successful</p>
              </div>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Your password has been updated. You can now log in with your new password.
              </p>
            </div>
            <Link href="/login"
              className="block w-full rounded-lg bg-emerald-600 py-3.5 text-center text-sm font-semibold text-white hover:bg-emerald-700 active:scale-[0.98]">
              Go to Login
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
              <label htmlFor="password" className="mb-1 block text-sm font-medium">New Password</label>
              <div className="relative">
                <input
                  id="password" type={showPw ? "text" : "password"} placeholder="At least 6 characters" required
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-zinc-300 px-4 py-3 pr-16 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:py-2.5 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-emerald-400"
                />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 px-1 py-1 text-xs text-zinc-400 hover:text-zinc-600">
                  {showPw ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="confirm" className="mb-1 block text-sm font-medium">Confirm Password</label>
              <input
                id="confirm" type={showPw ? "text" : "password"} placeholder="Re-enter your password" required
                value={confirm} onChange={(e) => setConfirm(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:py-2.5 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-emerald-400"
              />
            </div>

            <button disabled={loading}
              className="btn-glow w-full rounded-lg bg-emerald-600 py-3.5 text-sm font-semibold text-white hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-50">
              {loading ? "Resetting..." : "Reset Password"}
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

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordForm />
    </Suspense>
  );
}
