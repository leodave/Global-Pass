"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";
import { Payment } from "@/lib/types";
import AuthGuard from "@/components/AuthGuard";
import { PaymentCardSkeleton } from "@/components/Skeleton";
import { EmptyBookingsIllustration } from "@/components/Illustrations";
import { useToast } from "@/components/Toast";
import { ClipboardList, Clock, CheckCircle2, XCircle } from "lucide-react";
import Link from "next/link";

function MyBookingsContent() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      api.payments.getMy(user.id)
        .then((res) => setBookings(res.data))
        .catch((err) => setError(err instanceof Error ? err.message : "Failed to load bookings."))
        .finally(() => setLoading(false));
    }
  }, [user]);

  const handleCancel = async (id: string) => {
    if (!confirm("Cancel this payment? This cannot be undone.")) return;
    setCancellingId(id);
    try {
      await api.payments.cancel(id);
      setBookings((prev) => prev.filter((b) => b.id !== id));
      toast("Payment cancelled", "success");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed to cancel", "error");
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <div className="relative mx-auto max-w-2xl space-y-5 sm:space-y-6">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-indigo-100 via-purple-50 to-violet-100 dark:from-indigo-950/30 dark:via-black dark:to-violet-950/30" />
      <div className="flex items-center gap-4">
        <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 shrink-0" aria-hidden="true">
          <rect width="56" height="56" rx="14" className="fill-indigo-50 dark:fill-indigo-950/30" />
          <rect x="14" y="10" width="28" height="36" rx="4" className="fill-white dark:fill-zinc-700" />
          <rect x="14" y="10" width="28" height="36" rx="4" className="stroke-indigo-400 dark:stroke-indigo-500" strokeWidth="2" fill="none" />
          <rect x="19" y="16" width="18" height="3" rx="1.5" className="fill-indigo-500" />
          <rect x="19" y="22" width="10" height="2.5" rx="1" className="fill-zinc-300 dark:fill-zinc-500" />
          <circle cx="37" cy="23" r="3.5" className="fill-amber-400" />
          <rect x="19" y="28" width="10" height="2.5" rx="1" className="fill-zinc-300 dark:fill-zinc-500" />
          <circle cx="37" cy="29" r="3.5" className="fill-emerald-500" />
          <rect x="19" y="34" width="10" height="2.5" rx="1" className="fill-zinc-300 dark:fill-zinc-500" />
          <circle cx="37" cy="35" r="3.5" className="fill-amber-400" />
        </svg>
        <div>
          <h1 className="text-xl font-bold sm:text-2xl">
            My Bookings
          </h1>
          <p className="mt-0.5 text-sm text-zinc-500">
            Track your payment submissions and booking status.
          </p>
        </div>
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 p-3 dark:bg-red-900/20" role="alert">
          <p className="text-sm font-medium text-red-600">⚠️ {error}</p>
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => <PaymentCardSkeleton key={i} />)}
        </div>
      ) : bookings.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 p-8 text-center sm:p-10 dark:border-zinc-700">
          <EmptyBookingsIllustration className="mx-auto h-24 w-24" />
          <p className="mt-3 font-medium">No bookings yet</p>
          <p className="mt-1 text-sm text-zinc-500">Once you book a service and upload payment proof, it will show up here.</p>
          <Link href="/booking" className="mt-3 inline-block text-sm font-medium text-emerald-600 hover:underline">
            Browse services →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((b) => (
            <Link key={b.id} href={`/booking/${b.bookingId}`} className="block">
            <div className="card-hover rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {b.status === "VERIFIED" ? <CheckCircle2 size={16} className="text-green-500" /> : b.status === "REJECTED" ? <XCircle size={16} className="text-red-500" /> : <Clock size={16} className="text-yellow-500" />}
                  <p className="font-semibold">{b.bookingName}</p>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                  b.status === "VERIFIED" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                    : b.status === "REJECTED" ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                    : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                }`}>{b.status}</span>
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                {b.amount ? `EUR ${b.amount.toFixed(2)} · ` : ""}{b.originalFileName} · {new Date(b.createdAt).toLocaleDateString()}
              </p>
              {b.adminNote && (
                <p className="mt-2 rounded-lg bg-blue-50 p-2 text-xs text-blue-700 dark:bg-blue-900/20 dark:text-blue-300">
                  Admin: {b.adminNote}
                </p>
              )}
              {b.status === "PENDING" && (
                <button
                  onClick={(e) => { e.preventDefault(); handleCancel(b.id); }}
                  disabled={cancellingId === b.id}
                  className="mt-2 text-xs text-red-600 hover:underline disabled:opacity-50">
                  {cancellingId === b.id ? "Cancelling..." : "Cancel payment"}
                </button>
              )}
            </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function MyBookingsPage() {
  return (
    <AuthGuard>
      <MyBookingsContent />
    </AuthGuard>
  );
}
