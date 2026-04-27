"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { Search, ClipboardList } from "lucide-react";

interface BookingRow {
  id: string;
  userName: string;
  userEmail: string;
  serviceName: string;
  amount: number | null;
  currency: string;
  status: string;
  paymentNote: string | null;
  originalFileName: string | null;
  createdAt: string;
}

const STATUS_STYLES: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  VERIFIED: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  REJECTED: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export default function AdminBookingsPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [bookings, setBookings] = useState<BookingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "ADMIN")) router.push("/home");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (user?.role === "ADMIN") {
      api.bookings.getAll()
        .then((res) => setBookings(res.data))
        .catch((err) => setError(err instanceof Error ? err.message : "Failed to load"))
        .finally(() => setLoading(false));
    }
  }, [user]);

  if (isLoading || !user || user.role !== "ADMIN") {
    return <div className="flex justify-center py-24"><div className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-300 border-t-emerald-600" /></div>;
  }

  const statusFiltered = filter === "ALL" ? bookings : bookings.filter((b) => b.status === filter);
  const filtered = search
    ? statusFiltered.filter((b) =>
        b.userName?.toLowerCase().includes(search.toLowerCase()) ||
        b.userEmail?.toLowerCase().includes(search.toLowerCase()) ||
        b.serviceName?.toLowerCase().includes(search.toLowerCase())
      )
    : statusFiltered;

  const counts = {
    ALL: bookings.length,
    PENDING: bookings.filter((b) => b.status === "PENDING").length,
    VERIFIED: bookings.filter((b) => b.status === "VERIFIED").length,
    REJECTED: bookings.filter((b) => b.status === "REJECTED").length,
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="flex items-center gap-2 text-xl font-bold sm:text-2xl">
          <ClipboardList size={22} /> All Bookings
        </h1>
        <p className="mt-1 text-sm text-zinc-500">Overview of all user bookings and their status.</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input type="text" placeholder="Search by user or service..." value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-zinc-300 py-2 pl-9 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900" />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {(["ALL", "PENDING", "VERIFIED", "REJECTED"] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`shrink-0 rounded-lg px-3 py-2 text-xs font-medium transition ${filter === f ? "bg-emerald-600 text-white" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"}`}>
              {f} ({counts[f]})
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 p-3 dark:bg-red-900/20">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-800" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 p-8 text-center dark:border-zinc-700">
          <p className="font-medium">No bookings found</p>
        </div>
      ) : (
        <>
        <div className="space-y-3 sm:hidden">
          {filtered.map((b) => (
            <div key={b.id} className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{b.userName}</p>
                  <p className="text-xs text-zinc-400">{b.userEmail}</p>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[b.status] || ""}`}>
                  {b.status}
                </span>
              </div>
              <div className="mt-2 space-y-1 text-sm">
                <p className="text-zinc-500">Service: <span className="font-medium text-zinc-900 dark:text-white">{b.serviceName}</span></p>
                <p className="text-zinc-500">Amount: <span className="font-medium text-zinc-900 dark:text-white">{b.amount ? `${b.currency} ${b.amount.toFixed(2)}` : "—"}</span></p>
                {b.paymentNote && <p className="text-xs text-zinc-400 truncate">Note: {b.paymentNote}</p>}
                <p className="text-xs text-zinc-400">{new Date(b.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="hidden overflow-x-auto rounded-xl border border-zinc-200 sm:block dark:border-zinc-800">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
              <tr>
                <th className="px-4 py-3 font-medium">User</th>
                <th className="px-4 py-3 font-medium">Service</th>
                <th className="px-4 py-3 font-medium">Amount</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Payment Note</th>
                <th className="px-4 py-3 font-medium">File</th>
                <th className="px-4 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {filtered.map((b) => (
                <tr key={b.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
                  <td className="px-4 py-3">
                    <p className="font-medium">{b.userName}</p>
                    <p className="text-xs text-zinc-400">{b.userEmail}</p>
                  </td>
                  <td className="px-4 py-3">{b.serviceName}</td>
                  <td className="px-4 py-3 font-medium">
                    {b.amount ? `${b.currency} ${b.amount.toFixed(2)}` : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[b.status] || ""}`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="max-w-[200px] truncate px-4 py-3 text-xs text-zinc-500">
                    {b.paymentNote || "—"}
                  </td>
                  <td className="px-4 py-3 text-xs text-zinc-500">
                    {b.originalFileName || "—"}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-zinc-400">
                    {new Date(b.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </>
      )}
    </div>
  );
}
