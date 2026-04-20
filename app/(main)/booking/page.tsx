"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { Product } from "@/lib/types";

export default function BookingPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoading && !user) { router.push("/login"); return; }
    if (user) {
      api.products.getAll()
        .then((res) => setProducts(res.data))
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) return null;

  const filtered = products.filter(
    (p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="relative space-y-6">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-amber-100 via-yellow-50 to-orange-100 dark:from-amber-950/30 dark:via-black dark:to-orange-950/30" />
      <div>
        <h1 className="text-2xl font-bold">📋 Browse Services</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Choose a service below, then click &quot;View Details&quot; to learn more and book it.
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative w-full sm:w-72">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400">🔍</span>
          <input
            type="text"
            placeholder="Type to search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-zinc-300 py-2.5 pl-9 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-emerald-400"
          />
        </div>
        {search && (
          <p className="text-sm text-zinc-400">
            Showing {filtered.length} result{filtered.length !== 1 ? "s" : ""} for &quot;{search}&quot;
          </p>
        )}
      </div>

      {loading ? (
        <div className="py-16 text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-zinc-300 border-t-emerald-600" />
          <p className="mt-3 text-sm text-zinc-500">Loading available services...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 p-12 text-center dark:border-zinc-700">
          <p className="text-3xl">🔍</p>
          <p className="mt-2 font-medium">No services found</p>
          <p className="mt-1 text-sm text-zinc-500">
            {search ? "Try a different search term." : "New services are added regularly — check back soon!"}
          </p>
          {search && (
            <button onClick={() => setSearch("")} className="mt-3 text-sm font-medium text-emerald-600 hover:underline">
              Clear search
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <div key={p.id} className="flex flex-col justify-between rounded-xl border border-zinc-200 p-5 transition hover:border-emerald-300 hover:shadow-md dark:border-zinc-800 dark:hover:border-emerald-800">
              <div>
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-zinc-500 line-clamp-3">{p.description}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800">
                <div>
                  <p className="text-xs text-zinc-400">Price</p>
                  <span className="text-lg font-bold">{p.currency} {p.amount?.toFixed(2)}</span>
                </div>
                <Link href={`/booking/${p.id}`}
                  className="rounded-full bg-emerald-600 px-5 py-2 text-sm font-medium text-white hover:bg-emerald-700">
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
