"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { Product } from "@/lib/types";

function PaymentForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const productId = searchParams.get("productId");
  const [product, setProduct] = useState<Product | null>(null);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!user) { router.push("/login"); return; }
    if (productId) api.products.getById(productId).then((res) => setProduct(res.data)).catch(() => {});
  }, [productId, user, router]);

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    // Simulate payment processing — replace with real payment gateway
    await new Promise((r) => setTimeout(r, 1500));
    setProcessing(false);
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="mx-auto max-w-md space-y-4 pt-12 text-center">
        <div className="text-4xl">✅</div>
        <h1 className="text-2xl font-bold">Payment Successful!</h1>
        <p className="text-zinc-500">Your booking for {product?.name} has been confirmed.</p>
        <button onClick={() => router.push("/profile")}
          className="rounded-full bg-zinc-900 px-6 py-2.5 text-sm text-white hover:bg-zinc-700 dark:bg-white dark:text-black">
          View My Bookings
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md space-y-6">
      <h1 className="text-2xl font-bold">Payment</h1>

      {product && (
        <div className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
          <p className="font-medium">{product.name}</p>
          <p className="text-xl font-bold">{product.currency} {product.amount?.toFixed(2)}</p>
        </div>
      )}

      <form onSubmit={handlePay} className="space-y-4">
        <input type="text" placeholder="Card Number" required
          className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900" />
        <div className="flex gap-3">
          <input type="text" placeholder="MM/YY" required
            className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900" />
          <input type="text" placeholder="CVC" required
            className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900" />
        </div>
        <button disabled={processing}
          className="w-full rounded-lg bg-zinc-900 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50 dark:bg-white dark:text-black">
          {processing ? "Processing..." : `Pay ${product?.currency || ""} ${product?.amount?.toFixed(2) || ""}`}
        </button>
      </form>
    </div>
  );
}

export default function PaymentsPage() {
  return (
    <Suspense fallback={<p className="py-12 text-center text-zinc-500">Loading...</p>}>
      <PaymentForm />
    </Suspense>
  );
}
