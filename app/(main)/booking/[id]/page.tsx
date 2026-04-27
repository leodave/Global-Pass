"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { Booking } from "@/lib/types";
import Link from "next/link";
import AuthGuard from "@/components/AuthGuard";
import { Skeleton } from "@/components/Skeleton";
import { AlertTriangle, ArrowLeft, ChevronRight, Info, CheckCircle } from "lucide-react";

function BookingDetailContent() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id && user) {
      api.bookings.getById(user.id, id)
        .then((res) => setBooking(res.data))
        .catch((err) => setError(err instanceof Error ? err.message : "Failed to load service details."));
    }
  }, [id, user]);

  if (error) {
    return (
      <div className="py-16 text-center" role="alert">
        <AlertTriangle size={40} className="mx-auto text-zinc-300" />
        <p className="mt-2 font-medium">Failed to load service</p>
        <p className="mt-1 text-sm text-zinc-500">{error}</p>
        <Link href="/booking" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-emerald-600 hover:underline">
          <ArrowLeft size={14} /> Back to all services
        </Link>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-8 w-48 rounded-full" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-5 w-full" />
        <div className="rounded-xl border border-zinc-200 p-6 dark:border-zinc-800">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="mt-2 h-8 w-32" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto max-w-2xl space-y-5 sm:space-y-6">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-cyan-100 via-teal-50 to-emerald-100 dark:from-cyan-950/30 dark:via-black dark:to-emerald-950/30" />
      <Link href="/booking" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
        <ArrowLeft size={14} /> Back to all services
      </Link>

      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs text-zinc-400 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Booking progress">
        <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-1.5 font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
          Step 1: Review
        </span>
        <ChevronRight size={14} className="shrink-0" />
        <span className="shrink-0 rounded-full bg-zinc-100 px-2.5 py-1.5 dark:bg-zinc-800">Step 2: Payment</span>
        <ChevronRight size={14} className="shrink-0" />
        <span className="flex shrink-0 items-center gap-1 rounded-full bg-zinc-100 px-2.5 py-1.5 dark:bg-zinc-800">Step 3: Done <CheckCircle size={12} /></span>
      </div>

      <h1 className="text-2xl font-bold sm:text-3xl">{booking.name}</h1>
      <p className="text-sm text-zinc-600 sm:text-base dark:text-zinc-400">{booking.description}</p>

      <div className="rounded-xl border border-zinc-200 p-4 sm:p-6 dark:border-zinc-800">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-zinc-500">Total Price</p>
            <p className="text-2xl font-bold sm:text-3xl">{booking.currency} {booking.amount?.toFixed(2)}</p>
          </div>
          <Link
            href={`/payments?bookingId=${booking.id}`}
            className="w-full rounded-full bg-emerald-600 px-8 py-3.5 text-center text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 hover:bg-emerald-700 active:scale-[0.98] sm:w-auto"
          >
            Continue to Payment →
          </Link>
        </div>
        {booking.otherDetails && (
          <p className="mt-4 flex items-center gap-2 rounded-lg bg-zinc-50 p-3 text-sm text-zinc-500 dark:bg-zinc-900">
            <Info size={14} className="shrink-0" /> {booking.otherDetails}
          </p>
        )}
      </div>
    </div>
  );
}

export default function BookingDetailPage() {
  return (
    <AuthGuard>
      <BookingDetailContent />
    </AuthGuard>
  );
}
