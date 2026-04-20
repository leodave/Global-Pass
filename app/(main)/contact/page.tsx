"use client";

import { useState } from "react";
import { isValidEmail, sanitizeInput } from "@/lib/types";

const contacts = [
  { icon: "💬", label: "WhatsApp", href: "https://wa.me/251900000000", desc: "Chat with us instantly" },
  { icon: "✈️", label: "Telegram", href: "https://t.me/globalpass", desc: "Message us on Telegram" },
  { icon: "📧", label: "Email", href: "mailto:support@globalpass.com", desc: "support@globalpass.com" },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!isValidEmail(email)) { setError("Please enter a valid email address."); return; }
    const cleanMessage = sanitizeInput(message);
    if (cleanMessage.length < 10) { setError("Please write at least 10 characters so we can help you."); return; }

    try {
      const existing = JSON.parse(localStorage.getItem("gp_contact_queue") || "[]");
      existing.push({ email: email.trim(), message: cleanMessage, timestamp: new Date().toISOString() });
      localStorage.setItem("gp_contact_queue", JSON.stringify(existing));
    } catch { /* storage unavailable */ }

    setSubmitted(true);
    setEmail("");
    setMessage("");
  };

  return (
    <div className="relative mx-auto max-w-2xl space-y-8 sm:space-y-10">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100 dark:from-blue-950/30 dark:via-black dark:to-purple-950/30" />
      <div>
        <h1 className="text-xl font-bold sm:text-2xl">📞 Contact Us</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Reach out to us through any of the channels below — we&apos;re happy to help!
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-base font-semibold sm:text-lg">Get in Touch Directly</h2>
        <p className="text-sm text-zinc-500">Choose the way that works best for you:</p>
        <div className="grid gap-3 grid-cols-1 sm:grid-cols-3">
          {contacts.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-xl border border-zinc-200 p-4 transition hover:border-emerald-300 hover:shadow-md active:bg-zinc-50 sm:flex-col sm:items-center sm:gap-2 sm:p-5 sm:text-center dark:border-zinc-800 dark:hover:border-emerald-800 dark:active:bg-zinc-900"
              aria-label={`Contact us via ${c.label}`}
            >
              <span className="text-2xl sm:text-3xl" aria-hidden="true">{c.icon}</span>
              <div>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">{c.label}</span>
                <p className="text-xs text-zinc-500">{c.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-base font-semibold sm:text-lg">📩 Send Us a Message</h2>
        <p className="text-sm text-zinc-500">
          Prefer to write? Describe your issue and we&apos;ll get back to you within 24 hours.
        </p>
        {submitted ? (
          <div className="rounded-lg bg-green-50 p-5 text-center dark:bg-green-900/20" role="alert">
            <p className="text-2xl" aria-hidden="true">✅</p>
            <p className="mt-2 font-medium text-green-700 dark:text-green-400">Message sent successfully!</p>
            <p className="mt-1 text-sm text-green-600 dark:text-green-500">
              We&apos;ll get back to you within 24 hours at the email you provided.
            </p>
            <button onClick={() => setSubmitted(false)} className="mt-3 py-1 text-sm font-medium text-emerald-600 hover:underline">
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {error && (
              <div className="rounded-lg bg-red-50 p-3 dark:bg-red-900/20" role="alert">
                <p className="text-sm font-medium text-red-600">⚠️ {error}</p>
              </div>
            )}
            <div>
              <label htmlFor="contact-email" className="mb-1 block text-sm font-medium">Your Email</label>
              <input id="contact-email" type="email" placeholder="example@email.com" required autoComplete="email"
                value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:py-2.5 dark:border-zinc-700 dark:bg-zinc-900" />
              <p className="mt-1 text-xs text-zinc-400">So we can reply to you</p>
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-1 block text-sm font-medium">Your Message</label>
              <textarea id="contact-message" placeholder="Tell us what you need help with..." required rows={4}
                value={message} onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:py-2.5 dark:border-zinc-700 dark:bg-zinc-900" />
            </div>
            <button className="w-full rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700 active:scale-[0.98] sm:w-auto sm:py-2.5">
              Send Message
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
