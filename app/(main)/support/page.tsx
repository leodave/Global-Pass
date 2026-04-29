"use client";

import Link from "next/link";
import { HelpCircle, MessageCircle } from "lucide-react";

const faqs = [
  {
    q: "How do I book a service?",
    a: "Go to \"Services\" from the menu. Browse available services, click \"View Details\", then click \"Continue to Payment\" to complete your booking.",
  },
  {
    q: "How do I upload my payment proof?",
    a: "After selecting a service, you'll be taken to the payment page. Upload a screenshot or PDF of your payment receipt. Our team will verify it within 24 hours.",
  },
  {
    q: "Can I cancel a booking?",
    a: "Yes! Go to \"My Bookings\" and cancel any pending booking. Once verified or rejected, contact us for help.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept bank transfers and mobile payments. Upload a photo or screenshot of your receipt on our platform.",
  },
  {
    q: "How long does verification take?",
    a: "Most payments are verified within 24 hours. You'll receive confirmation once done.",
  },
  {
    q: "I'm having trouble logging in.",
    a: "Make sure you're using the same email you signed up with. Click \"Forgot password?\" on the login page to reset, or contact us via WhatsApp or Telegram.",
  },
];

export default function SupportPage() {
  return (
    <div className="relative mx-auto max-w-2xl space-y-8 sm:space-y-10">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-yellow-100 via-amber-50 to-lime-100 dark:from-yellow-950/30 dark:via-black dark:to-lime-950/30" />

      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400">
          <HelpCircle size={22} />
        </div>
        <div>
          <h1 className="text-xl font-bold sm:text-2xl">Help & FAQ</h1>
          <p className="mt-0.5 text-sm text-zinc-500">Tap a question to see the answer.</p>
        </div>
      </div>

      <section className="space-y-2 sm:space-y-3">
        {faqs.map((f, i) => (
          <details key={i} className="group rounded-lg border border-zinc-200 dark:border-zinc-800">
            <summary className="flex cursor-pointer items-center gap-3 px-4 py-4 text-sm font-medium leading-relaxed group-open:text-emerald-600 sm:text-base dark:group-open:text-emerald-400">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700 group-open:bg-emerald-600 group-open:text-white dark:bg-emerald-900/30 dark:text-emerald-400 dark:group-open:bg-emerald-500">{i + 1}</span>
              {f.q}
            </summary>
            <p className="px-4 pb-4 pl-13 text-sm leading-relaxed text-zinc-500">{f.a}</p>
          </details>
        ))}
      </section>

      <div className="rounded-xl border border-zinc-200 p-5 text-center sm:p-6 dark:border-zinc-800">
        <MessageCircle size={28} className="mx-auto text-emerald-500" />
        <p className="mt-2 font-medium">Still need help?</p>
        <p className="mt-1 text-sm text-zinc-500">We respond within 24 hours.</p>
        <Link
          href="/contact"
          className="mt-4 inline-block w-full rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700 active:scale-[0.98] sm:w-auto sm:py-2.5"
        >
          Contact Us →
        </Link>
      </div>
    </div>
  );
}
