"use client";

import { useState } from "react";

const faqs = [
  { q: "How do I book a pass?", a: "Browse available passes on the Booking page, select one, and proceed to payment." },
  { q: "Can I cancel a booking?", a: "Yes, go to Profile → My Bookings and cancel within 24 hours for a full refund." },
  { q: "What payment methods are accepted?", a: "We accept all major credit and debit cards." },
  { q: "How do I contact support?", a: "Use the form below or email support@globalpass.com." },
];

export default function SupportPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-10">
      <h1 className="text-2xl font-bold">Support</h1>

      {/* FAQ */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Frequently Asked Questions</h2>
        {faqs.map((f, i) => (
          <details key={i} className="rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-800">
            <summary className="cursor-pointer font-medium">{f.q}</summary>
            <p className="mt-2 text-sm text-zinc-500">{f.a}</p>
          </details>
        ))}
      </section>

      {/* Contact form */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Contact Us</h2>
        {submitted ? (
          <p className="rounded-lg bg-green-50 p-4 text-sm text-green-700 dark:bg-green-900/20 dark:text-green-400">
            Thanks! We&apos;ll get back to you within 24 hours.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="email" placeholder="Your email" required
              className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900" />
            <textarea placeholder="Describe your issue..." required rows={4}
              className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900" />
            <button className="rounded-lg bg-zinc-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-black">
              Send Message
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
