"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";
import { Booking } from "@/lib/types";
import Link from "next/link";
import AuthGuard from "@/components/AuthGuard";
import { AlertTriangle, ArrowLeft, Info } from "lucide-react";
import { Skeleton } from "@/components/Skeleton";

function BookingDetailContent() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id && user) {
      api.bookings.getById(user.id, id)
        .then((res) => setBooking(res.data))
        .catch(() => setError("Service not found."));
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
      </div>
    );
  }

  return (
    <div className="relative mx-auto max-w-2xl space-y-5 sm:space-y-6">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-cyan-100 via-teal-50 to-emerald-100 dark:from-cyan-950/30 dark:via-black dark:to-emerald-950/30" />
      <Link href="/my-bookings" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
        <ArrowLeft size={14} /> Back to my bookings
      </Link>

      <h1 className="text-2xl font-bold sm:text-3xl">{booking.name}</h1>
      {booking.description && <p className="text-sm text-zinc-600 sm:text-base dark:text-zinc-400">{booking.description}</p>}

      <div className="rounded-xl border border-zinc-200 p-4 sm:p-6 dark:border-zinc-800">
        <div className="space-y-3 text-sm">
          {booking.pageLink && (
            <div className="flex justify-between">
              <span className="text-zinc-500">Payment Page</span>
              <a href={booking.pageLink} target="_blank" rel="noopener noreferrer" className="font-medium text-emerald-600 hover:underline">{booking.pageLink}</a>
            </div>
          )}
          {booking.loginUsername && (
            <div className="flex justify-between">
              <span className="text-zinc-500">Login Username</span>
              <span className="font-medium">{booking.loginUsername}</span>
            </div>
          )}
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
