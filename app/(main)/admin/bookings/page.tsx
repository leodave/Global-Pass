"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { Booking } from "@/lib/types";
import { Search, ClipboardList, ExternalLink } from "lucide-react";

export default function AdminBookingsPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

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

  const filtered = search
    ? bookings.filter((b) =>
        b.name?.toLowerCase().includes(search.toLowerCase()) ||
        b.description?.toLowerCase().includes(search.toLowerCase()) ||
        b.pageLink?.toLowerCase().includes(search.toLowerCase())
      )
    : bookings;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="flex items-center gap-2 text-xl font-bold sm:text-2xl">
          <ClipboardList size={22} /> All Bookings
        </h1>
        <p className="mt-1 text-sm text-zinc-500">All service bookings from users.</p>
      </div>

      <div className="relative sm:max-w-xs">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
        <input type="text" placeholder="Search bookings..." value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-zinc-300 py-2 pl-9 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900" />
      </div>

      {error && <div className="rounded-lg bg-red-50 p-3 dark:bg-red-900/20"><p className="text-sm text-red-600">{error}</p></div>}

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
        {/* Mobile cards */}
        <div className="space-y-3 sm:hidden">
          {filtered.map((b) => (
            <div key={b.id} className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
              <p className="font-medium">{b.name}</p>
              {b.description && <p className="mt-1 text-xs text-zinc-500 line-clamp-2">{b.description}</p>}
              <div className="mt-2 space-y-1 text-sm">
                <p className="text-zinc-500">Amount: <span className="font-bold text-emerald-600">{b.currency} {b.amount?.toFixed(2)}</span></p>
                {b.pageLink && <a href={b.pageLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-emerald-600 hover:underline"><ExternalLink size={12} /> {b.pageLink}</a>}
                <p className="text-xs text-zinc-400">{new Date(b.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop table */}
        <div className="hidden overflow-x-auto rounded-xl border border-zinc-200 sm:block dark:border-zinc-800">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
              <tr>
                <th className="px-4 py-3 font-medium">Service</th>
                <th className="px-4 py-3 font-medium">Amount</th>
                <th className="px-4 py-3 font-medium">Link</th>
                <th className="px-4 py-3 font-medium">Login</th>
                <th className="px-4 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {filtered.map((b) => (
                <tr key={b.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
                  <td className="px-4 py-3">
                    <p className="font-medium">{b.name}</p>
                    {b.description && <p className="max-w-[200px] truncate text-xs text-zinc-400">{b.description}</p>}
                  </td>
                  <td className="px-4 py-3 font-bold text-emerald-600">{b.currency} {b.amount?.toFixed(2)}</td>
                  <td className="px-4 py-3">
                    {b.pageLink ? <a href={b.pageLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-emerald-600 hover:underline"><ExternalLink size={12} /> Open</a> : "—"}
                  </td>
                  <td className="px-4 py-3 text-xs text-zinc-500">{b.loginUsername || "—"}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-zinc-400">{new Date(b.createdAt).toLocaleDateString()}</td>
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
