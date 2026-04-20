"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { Product } from "@/lib/types";

export default function HomePage() {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    api.products.getAll().then((res) => setProducts(res.data)).catch(() => {});
  }, []);

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="space-y-4 pt-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight">
          {user ? `Welcome back, ${user.name}` : "Your Global Pass Awaits"}
        </h1>
        <p className="mx-auto max-w-lg text-lg text-zinc-500">
          Discover and book premium passes worldwide. One platform, unlimited access.
        </p>
        {!user && (
          <div className="flex justify-center gap-3 pt-2">
            <Link href="/signup" className="rounded-full bg-zinc-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-black">
              Get Started
            </Link>
            <Link href="/login" className="rounded-full border border-zinc-300 px-6 py-2.5 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900">
              Log In
            </Link>
          </div>
        )}
      </section>

      {/* Products grid */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Available Passes</h2>
        {products.length === 0 ? (
          <p className="text-zinc-500">No passes available yet.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <Link key={p.id} href={`/booking/${p.id}`}
                className="rounded-xl border border-zinc-200 p-5 transition hover:shadow-md dark:border-zinc-800">
                <h3 className="font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-zinc-500 line-clamp-2">{p.description}</p>
                <p className="mt-3 text-lg font-bold">
                  {p.currency} {p.amount?.toFixed(2)}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
