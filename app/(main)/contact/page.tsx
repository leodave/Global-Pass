"use client";

import { useState } from "react";
import { isValidEmail, sanitizeInput } from "@/lib/types";
import { api } from "@/lib/api";
import { useToast } from "@/components/Toast";
import FadeIn from "@/components/FadeIn";
import { MessageCircle, Send, Mail, Copy, ExternalLink, Headphones, PenLine } from "lucide-react";

const EMAIL = "globalpass1252@gmail.com";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?fs=1&to=${EMAIL}`;

const contacts = [
  { icon: <MessageCircle size={24} />, label: "WhatsApp", href: "https://wa.me/34623294239", desc: "Instant replies" },
  { icon: <Send size={24} />, label: "Telegram", href: "https://t.me/+34623294239", desc: "Fast messaging" },
];

export default function ContactPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!isValidEmail(email)) { setError("Please enter a valid email address."); return; }
    const cleanMessage = sanitizeInput(message);
    if (cleanMessage.length < 10) { setError("Please write at least 10 characters so we can help you."); return; }

    setLoading(true);
    try {
      await api.contact.submit({ email: email.trim(), message: cleanMessage });
      toast("Message sent! We'll get back to you within 24 hours.", "success");
      setEmail("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative mx-auto max-w-2xl space-y-8 sm:space-y-10">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100 dark:from-blue-950/30 dark:via-black dark:to-purple-950/30" />

      <FadeIn>
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400">
          <Headphones size={22} />
        </div>
        <div>
          <h1 className="text-xl font-bold sm:text-2xl">Contact Us</h1>
          <p className="mt-0.5 text-sm text-zinc-500">We respond within 24 hours.</p>
        </div>
      </div>
      </FadeIn>

      <FadeIn delay={100}>
      <section className="space-y-3">
        <h2 className="text-base font-semibold sm:text-lg">Get in Touch</h2>
        <div className="grid gap-3 grid-cols-1 sm:grid-cols-3">
          {contacts.map((c) => (
            <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-xl border border-zinc-200 p-4 transition hover:border-emerald-300 hover:shadow-md sm:flex-col sm:items-center sm:gap-2 sm:p-5 sm:text-center dark:border-zinc-800 dark:hover:border-emerald-800"
              aria-label={`Contact us via ${c.label}`}>
              <span className="text-emerald-600 dark:text-emerald-400">{c.icon}</span>
              <div>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">{c.label}</span>
                <p className="text-xs text-zinc-500">{c.desc}</p>
              </div>
            </a>
          ))}
          <EmailCard />
        </div>
      </section>
      </FadeIn>

      <FadeIn delay={200}>
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <PenLine size={18} className="text-emerald-600 dark:text-emerald-400" />
          <h2 className="text-base font-semibold sm:text-lg">Send a Message</h2>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {error && (
            <div className="rounded-lg bg-red-50 p-3 dark:bg-red-900/20" role="alert">
              <p className="text-sm font-medium text-red-600">{error}</p>
            </div>
          )}
          <div>
            <label htmlFor="contact-email" className="mb-1 block text-sm font-medium">Your Email</label>
            <input id="contact-email" type="email" placeholder="example@email.com" required autoComplete="email"
              value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:py-2.5 dark:border-zinc-700 dark:bg-zinc-900" />
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-1 block text-sm font-medium">Your Message</label>
            <textarea id="contact-message" placeholder="Tell us what you need help with..." required rows={4}
              value={message} onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:py-2.5 dark:border-zinc-700 dark:bg-zinc-900" />
          </div>
          <button disabled={loading}
            className="w-full rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-50 sm:w-auto sm:py-2.5">
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </section>
      </FadeIn>
    </div>
  );
}

function EmailCard() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="flex items-center gap-4 rounded-xl border border-zinc-200 p-4 sm:flex-col sm:items-center sm:gap-2 sm:p-5 sm:text-center dark:border-zinc-800">
      <span className="text-emerald-600 dark:text-emerald-400"><Mail size={24} /></span>
      <div className="flex-1 sm:flex-none">
        <span className="font-semibold text-emerald-600 dark:text-emerald-400">Email</span>
        <p className="text-xs text-zinc-500">{EMAIL}</p>
        <div className="mt-2 flex gap-2">
          <a href={GMAIL_COMPOSE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-emerald-700">
            <ExternalLink size={12} /> Gmail
          </a>
          <button onClick={copy} className="inline-flex items-center gap-1 rounded-md border border-zinc-300 px-2.5 py-1 text-xs font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800">
            <Copy size={12} /> {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>
    </div>
  );
}
