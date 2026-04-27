"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";
import { Payment } from "@/lib/types";
import AuthGuard from "@/components/AuthGuard";
import { PaymentCardSkeleton } from "@/components/Skeleton";
import { ClipboardList } from "lucide-react";
import Link from "next/link";

function MyBookingsContent() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      api.payments.getMy(user.id)
        .then((res) => setBookings(res.data))
        .catch((err) => setError(err instanceof Error ? err.message : "Failed to load bookings."))
        .finally(() => setLoading(false));
    }
  }, [user]);

  return (
    <div className="relative mx-auto max-w-2xl space-y-5 sm:space-y-6">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-indigo-100 via-purple-50 to-violet-100 dark:from-indigo-950/30 dark:via-black dark:to-violet-950/30" />
      <div>
        <h1 className="flex items-center gap-2 text-xl font-bold sm:text-2xl">
          <ClipboardList size={22} /> My Bookings
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Track your payment submissions and booking status.
        </p>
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
          <p className="text-3xl" aria-hidden="true">📋</p>
          <p className="mt-2 font-medium">No bookings yet</p>
          <p className="mt-1 text-sm text-zinc-500">Once you book a service and upload payment proof, it will show up here.</p>
          <Link href="/booking" className="mt-3 inline-block text-sm font-medium text-emerald-600 hover:underline">
            Browse services →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((b) => (
            <div key={b.id} className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
              <div className="flex items-center justify-between">
                <p className="font-semibold">{b.bookingName}</p>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                  b.status === "VERIFIED" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                    : b.status === "REJECTED" ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                    : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                }`}>{b.status}</span>
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                {b.originalFileName} · {new Date(b.createdAt).toLocaleDateString()}
              </p>
              {b.adminNote && (
                <p className="mt-2 rounded-lg bg-blue-50 p-2 text-xs text-blue-700 dark:bg-blue-900/20 dark:text-blue-300">
                  Admin: {b.adminNote}
                </p>
              )}
            </div>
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
