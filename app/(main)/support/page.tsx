"use client";

import Link from "next/link";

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
    a: "Yes! Go to \"My Account\" → \"My Bookings\" and cancel within 24 hours for a full refund. After 24 hours, please contact us for help.",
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
    a: "Make sure you're using the same email you signed up with. If you forgot your password, contact us via WhatsApp or Telegram and we'll help you reset it.",
  },
];

export default function SupportPage() {
  return (
    <div className="relative mx-auto max-w-2xl space-y-10">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-yellow-100 via-amber-50 to-lime-100 dark:from-yellow-950/30 dark:via-black dark:to-lime-950/30" />
      <div>
        <h1 className="text-2xl font-bold">❓ Help & FAQ</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Find answers to common questions below. Click on a question to see the answer.
        </p>
      </div>

      <section className="space-y-3">
        {faqs.map((f, i) => (
          <details key={i} className="group rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-800">
            <summary className="cursor-pointer font-medium group-open:text-emerald-600 dark:group-open:text-emerald-400">
              {f.q}
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">{f.a}</p>
          </details>
        ))}
      </section>

      <div className="rounded-xl border border-zinc-200 p-6 text-center dark:border-zinc-800">
        <p className="font-medium">Still need help?</p>
        <p className="mt-1 text-sm text-zinc-500">Reach out to us directly — we respond within 24 hours.</p>
        <Link
          href="/contact"
          className="mt-4 inline-block rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Contact Us →
        </Link>
      </div>
    </div>
  );
}
