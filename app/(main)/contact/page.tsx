"use client";

import { useState } from "react";
import { isValidEmail, sanitizeInput } from "@/lib/types";
import { api } from "@/lib/api";
import { useToast } from "@/components/Toast";
import { MessageCircle, Send, Mail, Copy, ExternalLink, Headphones, PenLine, HelpCircle, LayoutGrid } from "lucide-react";
import Link from "next/link";

const EMAIL = "globalpass1252@gmail.com";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?fs=1&to=${EMAIL}`;

const contacts = [
  { icon: <MessageCircle size={24} />, label: "WhatsApp", href: "https://wa.me/34623294239", desc: "Chat with us instantly" },
  { icon: <Send size={24} />, label: "Telegram", href: "https://t.me/+34623294239", desc: "Message us on Telegram" },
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
    <div className="relative mx-auto max-w-4xl sm:space-y-10">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100 dark:from-blue-950/30 dark:via-black dark:to-purple-950/30" />

      <div className="grid gap-10 lg:grid-cols-[1fr_220px]">
      <div className="space-y-8 sm:space-y-10">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400">
          <Headphones size={22} />
        </div>
        <div>
          <h1 className="text-xl font-bold sm:text-2xl">Contact Us</h1>
          <p className="mt-0.5 text-sm text-zinc-500">
            Reach out to us through any of the channels below — we&apos;re happy to help!
          </p>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="text-base font-semibold sm:text-lg">Get in Touch Directly</h2>
        <p className="text-sm text-zinc-500">Choose the way that works best for you:</p>
        <div className="grid gap-3 grid-cols-1 sm:grid-cols-3">
          {contacts.map((c) => (
            <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-xl border border-zinc-200 p-4 transition hover:border-emerald-300 hover:shadow-md active:bg-zinc-50 sm:flex-col sm:items-center sm:gap-2 sm:p-5 sm:text-center dark:border-zinc-800 dark:hover:border-emerald-800 dark:active:bg-zinc-900"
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

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <PenLine size={18} className="text-emerald-600 dark:text-emerald-400" />
          <h2 className="text-base font-semibold sm:text-lg">Send Us a Message</h2>
        </div>
        <p className="text-sm text-zinc-500">
          Prefer to write? Describe your issue and we&apos;ll get back to you within 24 hours.
        </p>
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
            <p className="mt-1 text-xs text-zinc-400">So we can reply to you</p>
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
          <div className="flex flex-wrap items-center gap-4 rounded-lg bg-emerald-50 p-3 text-xs text-zinc-600 dark:bg-emerald-950/20 dark:text-zinc-400">
            <span className="flex items-center gap-1.5"><svg viewBox="0 0 16 16" className="h-4 w-4" fill="none"><circle cx="8" cy="8" r="7" className="stroke-emerald-500" strokeWidth="1.5" /><path d="M8 4v4l3 2" className="stroke-emerald-500" strokeWidth="1.5" strokeLinecap="round" /></svg> Avg. response: &lt;24 hours</span>
            <span className="flex items-center gap-1.5"><svg viewBox="0 0 16 16" className="h-4 w-4" fill="none"><rect x="1" y="3" width="14" height="10" rx="2" className="stroke-emerald-500" strokeWidth="1.5" /><path d="M1 6l7 4 7-4" className="stroke-emerald-500" strokeWidth="1.5" /></svg> We read every message</span>
          </div>
        </form>
      </section>
      </div>

      {/* Side panel */}
      <div className="hidden space-y-4 lg:block" aria-hidden="true">
        <div className="sticky top-20 space-y-4">
          <svg viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto w-44">
            <circle cx="100" cy="100" r="70" className="fill-indigo-50 dark:fill-indigo-950/20" />
            {/* Chat bubbles */}
            <rect x="40" y="60" width="80" height="40" rx="10" className="fill-emerald-500" />
            <polygon points="55,100 65,100 50,112" className="fill-emerald-500" />
            <rect x="50" y="72" width="50" height="4" rx="2" className="fill-white/60" />
            <rect x="50" y="80" width="35" height="4" rx="2" className="fill-white/60" />
            <rect x="80" y="110" width="80" height="35" rx="10" className="fill-indigo-500 dark:fill-indigo-400" />
            <polygon points="145,145 135,145 150,155" className="fill-indigo-500 dark:fill-indigo-400" />
            <rect x="90" y="120" width="50" height="4" rx="2" className="fill-white/60" />
            <rect x="90" y="128" width="40" height="4" rx="2" className="fill-white/60" />
            {/* Dots */}
            <circle cx="45" cy="170" r="5" className="fill-emerald-400/30" />
            <circle cx="160" cy="55" r="4" className="fill-indigo-400/30" />
            <circle cx="170" cy="170" r="6" className="fill-amber-400/30" />
            <text x="100" y="195" textAnchor="middle" className="fill-zinc-400 dark:fill-zinc-500" fontSize="10" fontWeight="600" fontFamily="system-ui">We&apos;re here to help</text>
            <text x="100" y="210" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400" fontSize="11" fontWeight="700" fontFamily="system-ui">24/7 support</text>
          </svg>
          <div className="space-y-2">
            {[
              { label: "WhatsApp", desc: "Instant replies", color: "bg-green-500" },
              { label: "Telegram", desc: "Fast messaging", color: "bg-sky-500" },
              { label: "Email", desc: "Detailed support", color: "bg-indigo-500" },
            ].map((c) => (
              <div key={c.label} className="flex items-center gap-2.5 rounded-lg border border-zinc-200 p-2.5 dark:border-zinc-800">
                <span className={`h-2 w-2 shrink-0 rounded-full ${c.color}`} />
                <div>
                  <p className="text-xs font-medium">{c.label}</p>
                  <p className="text-xs text-zinc-400">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-zinc-200 pt-3 dark:border-zinc-800">
            <p className="mb-2 text-xs font-medium text-zinc-500">Useful Links</p>
            <div className="space-y-1.5">
              <Link href="/support" className="flex items-center gap-2 rounded-md p-2 text-xs transition hover:bg-zinc-100 dark:hover:bg-zinc-800">
                <HelpCircle size={13} className="text-amber-500" /> FAQ & Help
              </Link>
              <Link href="/booking" className="flex items-center gap-2 rounded-md p-2 text-xs transition hover:bg-zinc-100 dark:hover:bg-zinc-800">
                <LayoutGrid size={13} className="text-emerald-500" /> Browse Services
              </Link>
            </div>
          </div>
        </div>
      </div>

      </div>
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
