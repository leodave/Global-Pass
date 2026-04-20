"use client";

import { useEffect, useState, Suspense, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { Product } from "@/lib/types";
import Link from "next/link";

const ACCEPTED_TYPES = "image/png,image/jpeg,image/jpg,image/webp,application/pdf";

function PaymentForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const productId = searchParams.get("productId");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [product, setProduct] = useState<Product | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) { router.push("/login"); return; }
    if (productId) api.products.getById(productId).then((res) => setProduct(res.data)).catch(() => {});
  }, [productId, user, router]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (selected.size > 10 * 1024 * 1024) {
      setError("File is too large. Maximum size is 10 MB.");
      return;
    }

    setFile(selected);
    setError("");

    if (selected.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => setPreview(ev.target?.result as string);
      reader.readAsDataURL(selected);
    } else {
      setPreview(null);
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) { setError("Please upload your payment proof before submitting."); return; }
    setSubmitting(true);
    setError("");
    // TODO: Replace with real API call to upload file
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitting(false);
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="mx-auto max-w-md space-y-4 pt-12 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-4xl dark:bg-green-900/30">
          ✅
        </div>
        <h1 className="text-2xl font-bold">Payment Proof Submitted!</h1>
        <p className="text-zinc-500">
          Your payment proof for <span className="font-medium text-zinc-900 dark:text-white">{product?.name}</span> has been received.
        </p>
        <p className="text-sm text-zinc-400">
          Our team will verify your payment and confirm your booking within 24 hours. You will receive a confirmation via email.
        </p>
        <div className="flex flex-col gap-2 pt-2">
          <button
            onClick={() => router.push("/profile")}
            className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
          >
            View My Bookings
          </button>
          <Link href="/booking" className="text-sm text-zinc-500 hover:underline">
            Browse more services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto max-w-lg space-y-6">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-rose-100 via-pink-50 to-red-100 dark:from-rose-950/30 dark:via-black dark:to-red-950/30" />
      {/* Steps indicator */}
      <div className="flex items-center gap-2 text-xs text-zinc-400">
        <span className="rounded-full bg-zinc-100 px-2.5 py-1 dark:bg-zinc-800">Step 1: Review ✓</span>
        <span>→</span>
        <span className="rounded-full bg-emerald-100 px-2.5 py-1 font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
          Step 2: Upload Payment
        </span>
        <span>→</span>
        <span className="rounded-full bg-zinc-100 px-2.5 py-1 dark:bg-zinc-800">Step 3: Done</span>
      </div>

      <div>
        <h1 className="text-2xl font-bold">📤 Upload Payment Proof</h1>
        <p className="mt-1 text-sm text-zinc-500">
          After you make your payment, upload a screenshot, photo, or PDF of your payment receipt below.
        </p>
      </div>

      {product && (
        <div className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
          <p className="text-sm text-zinc-500">Service booked:</p>
          <p className="mt-1 font-semibold">{product.name}</p>
          <p className="mt-1 text-2xl font-bold text-emerald-600">{product.currency} {product.amount?.toFixed(2)}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="rounded-lg bg-red-50 p-3 dark:bg-red-900/20">
            <p className="text-sm font-medium text-red-600">⚠️ {error}</p>
          </div>
        )}

        {/* File upload area */}
        <div>
          <label className="mb-1 block text-sm font-medium">Payment Proof (required)</label>
          <p className="mb-3 text-xs text-zinc-400">
            Upload a screenshot, photo, or PDF of your payment receipt. Max 10 MB.
          </p>

          {!file ? (
            <label
              htmlFor="payment-file"
              className="flex cursor-pointer flex-col items-center gap-3 rounded-xl border-2 border-dashed border-zinc-300 p-8 text-center transition hover:border-emerald-400 hover:bg-emerald-50/50 dark:border-zinc-700 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/10"
            >
              <span className="text-4xl">📎</span>
              <div>
                <p className="font-medium text-emerald-600">Click here to choose a file</p>
                <p className="mt-1 text-xs text-zinc-400">PNG, JPG, WEBP, or PDF — up to 10 MB</p>
              </div>
              <input
                ref={fileInputRef}
                id="payment-file"
                type="file"
                accept={ACCEPTED_TYPES}
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          ) : (
            <div className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
              {preview && (
                <img src={preview} alt="Payment proof preview" className="mb-3 max-h-48 rounded-lg object-contain" />
              )}
              <div className="flex items-center justify-between">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{file.name}</p>
                  <p className="text-xs text-zinc-400">{(file.size / 1024 / 1024).toFixed(2)} MB · {file.type.split("/")[1].toUpperCase()}</p>
                </div>
                <button
                  type="button"
                  onClick={handleRemoveFile}
                  className="ml-3 rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  Remove
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Optional note */}
        <div>
          <label htmlFor="payment-note" className="mb-1 block text-sm font-medium">
            Additional Note (optional)
          </label>
          <textarea
            id="payment-note"
            placeholder="e.g. I paid via bank transfer, reference number is 12345..."
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900"
          />
          <p className="mt-1 text-xs text-zinc-400">Add any details that help us verify your payment faster</p>
        </div>

        <div className="rounded-lg bg-zinc-50 p-3 text-xs text-zinc-500 dark:bg-zinc-900">
          🔒 Your files are securely uploaded. Our team will review and confirm within 24 hours.
        </div>

        <button
          disabled={submitting || !file}
          className="w-full rounded-lg bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
        >
          {submitting ? "Submitting — please wait..." : "Submit Payment Proof"}
        </button>
      </form>

      {/* Contact for help */}
      <div className="rounded-lg border border-zinc-200 p-4 text-center text-sm dark:border-zinc-800">
        <p className="text-zinc-500">Need help with your payment?</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <a href="https://wa.me/251900000000" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline">
            💬 WhatsApp
          </a>
          <a href="https://t.me/globalpass" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline">
            ✈️ Telegram
          </a>
          <a href="mailto:support@globalpass.com" className="text-emerald-600 hover:underline">
            📧 Email
          </a>
        </div>
      </div>
    </div>
  );
}

export default function PaymentsPage() {
  return (
    <Suspense fallback={
      <div className="py-16 text-center">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-zinc-300 border-t-emerald-600" />
        <p className="mt-3 text-sm text-zinc-500">Loading payment page...</p>
      </div>
    }>
      <PaymentForm />
    </Suspense>
  );
}
