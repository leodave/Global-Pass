"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { User, Booking, Payment } from "@/lib/types";
import Link from "next/link";
import { Users, ClipboardList, ShieldCheck, Clock, CheckCircle2, XCircle } from "lucide-react";

export default function AdminDashboardPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.users.getAll().then((r) => setUsers(r.data)).catch(() => {}),
      api.bookings.getAll().then((r) => setBookings(r.data)).catch(() => {}),
      api.payments.getAll().then((r) => setPayments(r.data)).catch(() => {}),
    ]).finally(() => setLoading(false));
  }, []);

  const pending = payments.filter((p) => p.status === "PENDING").length;
  const verified = payments.filter((p) => p.status === "VERIFIED").length;
  const rejected = payments.filter((p) => p.status === "REJECTED").length;

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-800" />
        ))}
      </div>
    );
  }

  const stats = [
    { label: "Total Users", value: users.length, icon: <Users size={20} />, color: "text-blue-600 bg-blue-50 dark:bg-blue-900/20", href: "/admin/users" },
    { label: "Total Bookings", value: bookings.length, icon: <ClipboardList size={20} />, color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20", href: "/admin/bookings" },
    { label: "Pending Payments", value: pending, icon: <Clock size={20} />, color: "text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20", href: "/admin/payments" },
    { label: "Verified Payments", value: verified, icon: <CheckCircle2 size={20} />, color: "text-green-600 bg-green-50 dark:bg-green-900/20", href: "/admin/payments" },
    { label: "Rejected Payments", value: rejected, icon: <XCircle size={20} />, color: "text-red-600 bg-red-50 dark:bg-red-900/20", href: "/admin/payments" },
    { label: "Total Payments", value: payments.length, icon: <ShieldCheck size={20} />, color: "text-purple-600 bg-purple-50 dark:bg-purple-900/20", href: "/admin/payments" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold sm:text-2xl">Admin Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-500">Overview of your platform.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="card-hover rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
            <div className="flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${s.color}`}>
                {s.icon}
              </div>
              <div>
                <p className="text-2xl font-bold">{s.value}</p>
                <p className="text-xs text-zinc-500">{s.label}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent pending payments */}
      {pending > 0 && (
        <div className="space-y-3">
          <h2 className="text-base font-semibold">Recent Pending Payments</h2>
          <div className="space-y-2">
            {payments
              .filter((p) => p.status === "PENDING")
              .slice(0, 5)
              .map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
                  <div>
                    <p className="text-sm font-medium">{p.userName}</p>
                    <p className="text-xs text-zinc-400">{p.userEmail} · {new Date(p.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-emerald-600">{p.currency || "EUR"} {p.amount?.toFixed(2)}</p>
                    <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-medium text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">PENDING</span>
                  </div>
                </div>
              ))}
          </div>
          <Link href="/admin/payments" className="inline-block text-sm font-medium text-emerald-600 hover:underline">
            View all payments →
          </Link>
        </div>
      )}
    </div>
  );
}
