"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { Product } from "@/lib/types";
import Link from "next/link";

export default function BookingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (!isLoading && !user) { router.push("/login"); return; }
    if (id && user) api.products.getById(id).then((res) => setProduct(res.data)).catch(() => {});
  }, [id, user, isLoading, router]);

  if (isLoading || !user) return null;

  if (!product) {
    return (
      <div className="py-16 text-center">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-zinc-300 border-t-emerald-600" />
        <p className="mt-3 text-sm text-zinc-500">Loading service details...</p>
      </div>
    );
  }

  return (
    <div className="relative mx-auto max-w-2xl space-y-6">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-cyan-100 via-teal-50 to-emerald-100 dark:from-cyan-950/30 dark:via-black dark:to-emerald-950/30" />
      <Link href="/booking" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
        ← Back to all services
      </Link>

      {/* Steps indicator */}
      <div className="flex items-center gap-2 text-xs text-zinc-400">
        <span className="rounded-full bg-emerald-100 px-2.5 py-1 font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
          Step 1: Review
        </span>
        <span>→</span>
        <span className="rounded-full bg-zinc-100 px-2.5 py-1 dark:bg-zinc-800">Step 2: Upload Payment</span>
        <span>→</span>
        <span className="rounded-full bg-zinc-100 px-2.5 py-1 dark:bg-zinc-800">Step 3: Done ✅</span>
      </div>

      <h1 className="text-3xl font-bold">{product.name}</h1>
      <p className="text-zinc-600 dark:text-zinc-400">{product.description}</p>

      <div className="rounded-xl border border-zinc-200 p-6 dark:border-zinc-800">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-zinc-500">Total Price</p>
            <p className="text-3xl font-bold">{product.currency} {product.amount?.toFixed(2)}</p>
          </div>
          <Link
            href={`/payments?productId=${product.id}`}
            className="rounded-full bg-emerald-600 px-8 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 hover:bg-emerald-700"
          >
            Continue to Payment →
          </Link>
        </div>
        {product.otherDetails && (
          <p className="mt-4 rounded-lg bg-zinc-50 p-3 text-sm text-zinc-500 dark:bg-zinc-900">
            ℹ️ {product.otherDetails}
          </p>
        )}
      </div>
    </div>
  );
}
