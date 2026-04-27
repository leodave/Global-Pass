"use client";

import Link from "next/link";
import { HelpCircle, MessageCircle, LayoutGrid, ArrowLeftRight, User } from "lucide-react";

const faqs = [
  {
    q: "How do I book a service?",
    a: "Go to the \"Services\" page from the menu at the top. Browse the available services, click \"View Details\" on the one you want, then click \"Continue to Payment\" to complete your booking.",
  },
  {
    q: "How do I upload my payment proof?",
    a: "After selecting a service, you'll be taken to the payment page. Click the upload area to choose a screenshot, photo, or PDF of your payment receipt. Then click \"Submit Payment Proof\". Our team will verify it within 24 hours.",
  },
  {
    q: "Can I cancel a booking?",
    a: "Yes! Go to \"My Bookings\" and click \"Cancel payment\" on any booking that is still pending. Once a payment has been verified or rejected by our team, it can no longer be cancelled. Contact us if you need further help.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept bank transfers and mobile payments. After you pay, simply upload a photo or screenshot of your receipt on our platform.",
  },
  {
    q: "How long does it take to verify my payment?",
    a: "Most payments are verified within 24 hours. You'll receive an email confirmation once it's done. If it takes longer, contact us via WhatsApp or Telegram.",
  },
  {
    q: "I'm having trouble logging in. What should I do?",
    a: "Make sure you're using the same email you signed up with. If you forgot your password, click \"Forgot password?\" on the login page to start the reset process. You can also contact us via WhatsApp or Telegram for help.",
  },
];

export default function SupportPage() {
  return (
    <div className="relative mx-auto max-w-4xl">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-yellow-100 via-amber-50 to-lime-100 dark:from-yellow-950/30 dark:via-black dark:to-lime-950/30" />

      <div className="grid gap-10 lg:grid-cols-[1fr_220px]">
        {/* Main content */}
        <div className="space-y-8 sm:space-y-10">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400">
              <HelpCircle size={22} />
            </div>
            <div>
              <h1 className="text-xl font-bold sm:text-2xl">Help & FAQ</h1>
              <p className="mt-0.5 text-sm text-zinc-500">
                Find answers to common questions below. Tap a question to see the answer.
              </p>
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
            <p className="mt-1 text-sm text-zinc-500">Reach out to us directly — we respond within 24 hours.</p>
            <Link
              href="/contact"
              className="mt-4 inline-block w-full rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700 active:scale-[0.98] sm:w-auto sm:py-2.5"
            >
              Contact Us →
            </Link>
          </div>
        </div>

        {/* Side panel */}
        <div className="hidden space-y-4 lg:block" aria-hidden="true">
          <div className="sticky top-20 space-y-4">
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto w-44">
              <circle cx="100" cy="90" r="70" className="fill-amber-50 dark:fill-amber-950/20" />
              <circle cx="100" cy="90" r="40" className="fill-white dark:fill-zinc-700" />
              <circle cx="100" cy="90" r="40" className="stroke-amber-400 dark:stroke-amber-500" strokeWidth="2.5" fill="none" />
              <text x="100" y="98" textAnchor="middle" className="fill-amber-500" fontSize="32" fontWeight="800" fontFamily="system-ui">?</text>
              <circle cx="50" cy="50" r="8" className="fill-emerald-400" />
              <path d="M46 50l3 3 6-6" className="stroke-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <circle cx="155" cy="60" r="8" className="fill-sky-400" />
              <path d="M152 60h6M155 57v6" className="stroke-white" strokeWidth="2" strokeLinecap="round" />
              <circle cx="60" cy="140" r="6" className="fill-violet-400/40" />
              <circle cx="145" cy="145" r="5" className="fill-emerald-400/40" />
              <text x="100" y="180" textAnchor="middle" className="fill-zinc-400 dark:fill-zinc-500" fontSize="10" fontWeight="600" fontFamily="system-ui">Quick answers to</text>
              <text x="100" y="194" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400" fontSize="11" fontWeight="700" fontFamily="system-ui">common questions</text>
            </svg>
            <div className="rounded-xl border border-zinc-200 p-4 text-center dark:border-zinc-800">
              <p className="text-xs font-medium text-zinc-500">Can&apos;t find your answer?</p>
              <p className="mt-1 text-xs text-zinc-400">Our team responds within 24 hours via WhatsApp, Telegram, or email.</p>
            </div>
            <div className="border-t border-zinc-200 pt-3 dark:border-zinc-800">
              <p className="mb-2 text-xs font-medium text-zinc-500">Useful Links</p>
              <div className="space-y-1.5">
                <Link href="/booking" className="flex items-center gap-2 rounded-md p-2 text-xs transition hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <LayoutGrid size={13} className="text-emerald-500" /> Browse Services
                </Link>
                <Link href="/rate-calculator" className="flex items-center gap-2 rounded-md p-2 text-xs transition hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <ArrowLeftRight size={13} className="text-amber-500" /> Rate Calculator
                </Link>
                <Link href="/profile" className="flex items-center gap-2 rounded-md p-2 text-xs transition hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <User size={13} className="text-sky-500" /> My Account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
