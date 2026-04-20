"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { Product } from "@/lib/types";

export default function BookingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (id) api.products.getById(id).then((res) => setProduct(res.data)).catch(() => {});
  }, [id]);

  if (!product) return <p className="py-12 text-center text-zinc-500">Loading...</p>;

  const handleBook = () => {
    if (!user) { router.push("/login"); return; }
    router.push(`/payments?productId=${product.id}`);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-3xl font-bold">{product.name}</h1>
      <p className="text-zinc-600 dark:text-zinc-400">{product.description}</p>

      <div className="rounded-xl border border-zinc-200 p-6 dark:border-zinc-800">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-zinc-500">Price</p>
            <p className="text-2xl font-bold">{product.currency} {product.amount?.toFixed(2)}</p>
          </div>
          <button onClick={handleBook}
            className="rounded-full bg-zinc-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200">
            Book Now
          </button>
        </div>
        {product.otherDetails && (
          <p className="mt-4 text-sm text-zinc-500">{product.otherDetails}</p>
        )}
      </div>
    </div>
  );
}
