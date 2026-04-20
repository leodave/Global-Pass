"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { Product } from "@/lib/types";

export default function BookingPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.products.getAll().then((res) => setProducts(res.data)).catch(() => {});
  }, []);

  const filtered = products.filter(
    (p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold">Book a Pass</h1>
        <input
          type="text" placeholder="Search passes..." value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-zinc-300 px-4 py-2 text-sm outline-none focus:border-zinc-900 sm:w-64 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-white"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-zinc-500">No passes found.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <div key={p.id} className="flex flex-col justify-between rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
              <div>
                <h3 className="font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-zinc-500 line-clamp-3">{p.description}</p>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-bold">{p.currency} {p.amount?.toFixed(2)}</span>
                <Link href={`/booking/${p.id}`}
                  className="rounded-full bg-zinc-900 px-4 py-1.5 text-sm text-white hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200">
                  Book
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
