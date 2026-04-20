"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { Product } from "@/lib/types";
import AuthGuard from "@/components/AuthGuard";

function BookingContent() {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProducts = () => {
    setError("");
    setLoading(true);
    api.products.getAll()
      .then((res) => setProducts(res.data))
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load services."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (user) loadProducts();
  }, [user]);

  const filtered = products.filter(
    (p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="relative space-y-5 sm:space-y-6">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-amber-100 via-yellow-50 to-orange-100 dark:from-amber-950/30 dark:via-black dark:to-orange-950/30" />
      <div>
        <h1 className="text-xl font-bold sm:text-2xl">📋 Browse Services</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Choose a service below, then click &quot;View Details&quot; to learn more and book it.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <div className="relative w-full sm:w-72">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" aria-hidden="true">🔍</span>
          <input
            type="text"
            placeholder="Type to search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search services"
            className="w-full rounded-lg border border-zinc-300 py-3 pl-9 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:py-2.5 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-emerald-400"
          />
        </div>
        {search && (
          <p className="text-sm text-zinc-400" aria-live="polite">
            Showing {filtered.length} result{filtered.length !== 1 ? "s" : ""} for &quot;{search}&quot;
          </p>
        )}
      </div>

      {error ? (
        <div className="rounded-2xl border border-red-200 p-8 text-center sm:p-12 dark:border-red-800" role="alert">
          <p className="text-3xl" aria-hidden="true">⚠️</p>
          <p className="mt-2 font-medium">Failed to load services</p>
          <p className="mt-1 text-sm text-zinc-500">{error}</p>
          <button onClick={loadProducts} className="mt-3 text-sm font-medium text-emerald-600 hover:underline">
            Try again
          </button>
        </div>
      ) : loading ? (
        <div className="py-16 text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-zinc-300 border-t-emerald-600" role="status" aria-label="Loading services" />
          <p className="mt-3 text-sm text-zinc-500">Loading available services...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 p-8 text-center sm:p-12 dark:border-zinc-700">
          <p className="text-3xl" aria-hidden="true">🔍</p>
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
            <div key={p.id} className="flex flex-col justify-between rounded-xl border border-zinc-200 p-4 transition hover:border-emerald-300 hover:shadow-md sm:p-5 dark:border-zinc-800 dark:hover:border-emerald-800">
              <div>
                <h3 className="text-base font-semibold sm:text-lg">{p.name}</h3>
                <p className="mt-1 text-sm text-zinc-500 line-clamp-3">{p.description}</p>
              </div>
              <div className="mt-4 flex flex-col gap-3 border-t border-zinc-100 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
                <div>
                  <p className="text-xs text-zinc-400">Price</p>
                  <span className="text-lg font-bold">{p.currency} {p.amount?.toFixed(2)}</span>
                </div>
                <Link href={`/booking/${p.id}`}
                  className="rounded-full bg-emerald-600 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-emerald-700 active:scale-[0.98]">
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

export default function BookingPage() {
  return (
    <AuthGuard>
      <BookingContent />
    </AuthGuard>
  );
}
