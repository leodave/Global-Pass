"use client";

import { useEffect, useState, Suspense, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { Booking } from "@/lib/types";
import { getServiceById } from "@/lib/services";
import Link from "next/link";
import AuthGuard from "@/components/AuthGuard";
import { useToast } from "@/components/Toast";
import AnimatedCheckmark from "@/components/AnimatedCheckmark";
import { Upload, Paperclip, Image, FileText, FileSpreadsheet, File, X as XIcon, Lock, MessageCircle, Send, Mail } from "lucide-react";

const ACCEPTED_TYPES = "image/png,image/jpeg,image/webp,application/pdf,.doc,.docx,.xls,.xlsx";
const MAX_FILE_SIZE = 10 * 1024 * 1024;

const FILE_ICONS: Record<string, React.ReactNode> = {
  "image/": <Image size={32} className="text-zinc-400" />,
  "application/pdf": <FileText size={32} className="text-zinc-400" />,
  "application/msword": <File size={32} className="text-zinc-400" />,
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": <File size={32} className="text-zinc-400" />,
  "application/vnd.ms-excel": <FileSpreadsheet size={32} className="text-zinc-400" />,
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": <FileSpreadsheet size={32} className="text-zinc-400" />,
};

function getFileIcon(contentType: string) {
  if (contentType.startsWith("image/")) return FILE_ICONS["image/"];
  return FILE_ICONS[contentType] || <Paperclip size={32} className="text-zinc-400" />;
}

function PaymentForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const bookingId = searchParams.get("bookingId");
  const urlAmount = searchParams.get("amount");
  const urlCurrency = searchParams.get("currency") || "EUR";
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const { toast } = useToast();

  useEffect(() => {
    if (bookingId) {
      const found = getServiceById(bookingId);
      if (found) setBooking(found);
      else setError("Service not found.");
    }
  }, [bookingId]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    if (selected.size > MAX_FILE_SIZE) { setError("File is too large. Maximum size is 10 MB."); return; }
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
    if (!file || !bookingId || !user || !booking) { setError("Please upload your payment proof before submitting."); return; }
    setSubmitting(true);
    setError("");
    try {
      await api.payments.upload(file, bookingId, user.id, note || undefined, urlAmount ? parseFloat(urlAmount) : undefined);
      toast("Payment proof submitted!", "success");
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="mx-auto max-w-md space-y-4 px-2 pt-8 text-center sm:pt-12">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full sm:h-16 sm:w-16" aria-hidden="true">
          <AnimatedCheckmark size={64} />
        </div>
        <h1 className="text-xl font-bold sm:text-2xl">Payment Proof Submitted!</h1>
        <p className="text-sm text-zinc-500 sm:text-base">
          Your payment proof for <span className="font-medium text-zinc-900 dark:text-white">{booking?.name}</span> has been received.
        </p>
        <p className="text-xs text-zinc-400 sm:text-sm">
          Our team will verify your payment and confirm your booking within 24 hours.
        </p>
        <div className="flex flex-col gap-2 pt-2">
          <button onClick={() => router.push("/my-bookings")} className="w-full rounded-full bg-emerald-600 px-6 py-3 text-sm font-medium text-white hover:bg-emerald-700 active:scale-[0.98]">
            View My Bookings
          </button>
          <Link href="/booking" className="py-2 text-sm text-zinc-500 hover:underline">Browse more services</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto max-w-lg space-y-5 sm:space-y-6">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-rose-100 via-pink-50 to-red-100 dark:from-rose-950/30 dark:via-black dark:to-red-950/30" />

      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs text-zinc-400 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Payment progress">
        <span className="shrink-0 rounded-full bg-zinc-100 px-2.5 py-1.5 dark:bg-zinc-800">Step 1: Review ✓</span>
        <span aria-hidden="true" className="shrink-0">→</span>
        <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-1.5 font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">Step 2: Upload</span>
        <span aria-hidden="true" className="shrink-0">→</span>
        <span className="shrink-0 rounded-full bg-zinc-100 px-2.5 py-1.5 dark:bg-zinc-800">Step 3: Done</span>
      </div>

      <div className="flex items-center gap-4">
        <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 shrink-0" aria-hidden="true">
          <rect width="56" height="56" rx="14" className="fill-rose-50 dark:fill-rose-950/30" />
          <rect x="14" y="12" width="28" height="34" rx="4" className="fill-white dark:fill-zinc-700" />
          <rect x="14" y="12" width="28" height="34" rx="4" className="stroke-rose-400 dark:stroke-rose-500" strokeWidth="2" fill="none" />
          <rect x="19" y="18" width="18" height="3" rx="1.5" className="fill-emerald-500" />
          <rect x="19" y="24" width="14" height="2.5" rx="1" className="fill-zinc-300 dark:fill-zinc-500" />
          <rect x="19" y="29" width="18" height="2.5" rx="1" className="fill-zinc-300 dark:fill-zinc-500" />
          <path d="M22 38l4 4 8-8" className="stroke-emerald-500" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
        <div>
          <h1 className="text-xl font-bold sm:text-2xl">Upload Payment Proof</h1>
          <p className="mt-0.5 text-sm text-zinc-500">Upload a screenshot, photo, PDF, or document of your payment receipt.</p>
        </div>
      </div>

      {booking && (
        <div className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
          <p className="text-sm text-zinc-500">Service:</p>
          <p className="mt-1 font-semibold">{booking.name}</p>
          {urlAmount && (
            <p className="mt-1 text-xl font-bold text-emerald-600 sm:text-2xl">{urlCurrency} {parseFloat(urlAmount).toFixed(2)}</p>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
        {error && (
          <div className="rounded-lg bg-red-50 p-3 dark:bg-red-900/20" role="alert">
            <p className="text-sm font-medium text-red-600">⚠️ {error}</p>
          </div>
        )}

        <div>
          <label className="mb-1 block text-sm font-medium">Payment Proof (required)</label>
          <p className="mb-3 text-xs text-zinc-400">Max 10 MB. PNG, JPG, WEBP, PDF, DOC, DOCX, XLS, or XLSX.</p>

          {!file ? (
            <label htmlFor="payment-file"
              className="flex cursor-pointer flex-col items-center gap-3 rounded-xl border-2 border-dashed border-zinc-300 p-6 text-center transition hover:border-emerald-400 hover:bg-emerald-50/50 active:bg-emerald-50 sm:p-8 dark:border-zinc-700 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/10">
              <Paperclip size={32} className="text-emerald-600" />
              <div>
                <p className="font-medium text-emerald-600">Tap to choose a file</p>
                <p className="mt-1 text-xs text-zinc-400">Images, PDF, Word, or Excel — up to 10 MB</p>
              </div>
              <input ref={fileInputRef} id="payment-file" type="file" accept={ACCEPTED_TYPES} onChange={handleFileChange} className="hidden" />
            </label>
          ) : (
            <div className="rounded-xl border border-zinc-200 p-3 sm:p-4 dark:border-zinc-800">
              {preview ? (
                <img src={preview} alt="Payment proof preview" className="mb-3 max-h-40 w-full rounded-lg object-contain sm:max-h-48" />
              ) : (
                <div className="mb-3 flex items-center justify-center rounded-lg bg-zinc-50 p-6 text-4xl dark:bg-zinc-800">
                  {getFileIcon(file.type)}
                </div>
              )}
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{file.name}</p>
                  <p className="text-xs text-zinc-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                <button type="button" onClick={handleRemoveFile}
                  className="shrink-0 rounded-lg px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 active:bg-red-100 dark:hover:bg-red-900/20">
                  Remove
                </button>
              </div>
            </div>
          )}
        </div>

        <div>
          <label htmlFor="payment-note" className="mb-1 block text-sm font-medium">Additional Note (optional)</label>
          <textarea id="payment-note" placeholder="e.g. Bank transfer, ref #12345..." rows={3} value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:py-2.5 dark:border-zinc-700 dark:bg-zinc-900" />
        </div>

        <div className="rounded-lg bg-zinc-50 p-3 text-xs text-zinc-500 dark:bg-zinc-900 flex items-center gap-2">
          <Lock size={14} /> Your files are securely uploaded. We&apos;ll review within 24 hours.
        </div>

        <button disabled={submitting || !file || !booking}
          className="w-full rounded-lg bg-emerald-600 py-3.5 text-sm font-semibold text-white hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-50">
          {submitting ? "Uploading — please wait..." : "Submit Payment Proof"}
        </button>
      </form>

      <div className="rounded-lg border border-zinc-200 p-4 text-center text-sm dark:border-zinc-800">
        <p className="text-zinc-500">Need help?</p>
        <div className="mt-2 flex flex-wrap justify-center gap-4">
          <a href="https://wa.me/34623294239" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 py-1 text-emerald-600 hover:underline"><MessageCircle size={14} /> WhatsApp</a>
          <a href="https://t.me/+34623294239" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 py-1 text-emerald-600 hover:underline"><Send size={14} /> Telegram</a>
          <a href="mailto:globalpass1252@gmail.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 py-1 text-emerald-600 hover:underline"><Mail size={14} /> Email</a>
        </div>
      </div>
    </div>
  );
}

export default function PaymentsPage() {
  return (
    <AuthGuard>
      <Suspense fallback={
        <div className="py-16 text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-zinc-300 border-t-emerald-600" role="status" aria-label="Loading" />
          <p className="mt-3 text-sm text-zinc-500">Loading payment page...</p>
        </div>
      }>
        <PaymentForm />
      </Suspense>
    </AuthGuard>
  );
}
