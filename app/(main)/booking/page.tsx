"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { Booking } from "@/lib/types";
import { services } from "@/lib/services";
import AuthGuard from "@/components/AuthGuard";
import { useToast } from "@/components/Toast";
import { isValidEmail, sanitizeInput } from "@/lib/types";
import { EmptySearchIllustration } from "@/components/Illustrations";
import {
  GraduationCap, Monitor, Briefcase, Gamepad2, ShoppingBag,
  Home, Plane, Package, Search, Send, ChevronRight, X, Calculator,
} from "lucide-react";

const CATEGORIES: { label: string; icon: React.ReactNode; keywords: string[] }[] = [
  { label: "Study Abroad", icon: <GraduationCap size={16} />, keywords: ["tuition", "university", "application fee", "exam registration", "student housing", "ielts", "toefl", "gre"] },
  { label: "Digital Subscriptions", icon: <Monitor size={16} />, keywords: ["netflix", "spotify", "adobe", "microsoft", "canva", "ai tools", "app store", "google play", "domain", "hosting", "online course"] },
  { label: "Freelancer & Remote", icon: <Briefcase size={16} />, keywords: ["freelance", "developer tools", "portfolio", "certification", "linkedin"] },
  { label: "Gaming & Entertainment", icon: <Gamepad2 size={16} />, keywords: ["playstation", "xbox", "steam", "in-game", "youtube premium", "disney", "streaming upgrade"] },
  { label: "Online Shopping", icon: <ShoppingBag size={16} />, keywords: ["amazon", "aliexpress", "ebay", "electronics", "gadget", "books", "study material", "clothing", "fashion", "shipping", "forwarding"] },
  { label: "Relocation & Setup", icon: <Home size={16} />, keywords: ["accommodation", "temporary housing", "transport card", "sim", "onboarding"] },
  { label: "Travel & Hotels", icon: <Plane size={16} />, keywords: ["flight", "hotel", "travel insurance", "event", "conference", "car rental"] },
  { label: "Other / Custom", icon: <Package size={16} />, keywords: ["custom", "donation", "crowdfunding", "recurring"] },
];

function categorize(booking: Booking): string {
  const text = (booking.name + " " + booking.description).toLowerCase();
  for (const cat of CATEGORIES) {
    if (cat.keywords.some((kw) => text.includes(kw))) return cat.label;
  }
  return "Other / Custom";
}

function BookingContent() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [amount, setAmount] = useState("");
  const [eurRate, setEurRate] = useState(0);
  const [rateError, setRateError] = useState(false);

  useEffect(() => {
    fetch("/api/rates")
      .then((res) => res.json())
      .then((data) => {
        if (data.allLastprice?.EUR) setEurRate(data.allLastprice.EUR);
        else setRateError(true);
      })
      .catch(() => setRateError(true));
  }, []);

  const filtered = services.filter(
    (p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())
  );

  const grouped = CATEGORIES.map((cat) => ({
    ...cat,
    items: filtered.filter((b) => categorize(b) === cat.label),
  })).filter((g) => g.items.length > 0);

  const etbAmount = amount && eurRate ? (parseFloat(amount) * eurRate).toFixed(2) : "";

  const handleSelect = (id: string) => {
    setSelectedId(selectedId === id ? null : id);
    setAmount("");
  };

  return (
    <div className="relative space-y-6">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-amber-100 via-yellow-50 to-orange-100 dark:from-amber-950/30 dark:via-black dark:to-orange-950/30" />

      <div className="flex items-center gap-4">
        <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 shrink-0" aria-hidden="true">
          <rect width="56" height="56" rx="14" className="fill-amber-50 dark:fill-amber-950/30" />
          <rect x="12" y="18" width="32" height="24" rx="4" className="fill-white dark:fill-zinc-700" />
          <rect x="12" y="18" width="32" height="24" rx="4" className="stroke-amber-500 dark:stroke-amber-400" strokeWidth="2" fill="none" />
          <rect x="17" y="23" width="14" height="3" rx="1.5" className="fill-emerald-500" />
          <rect x="17" y="29" width="22" height="2.5" rx="1" className="fill-zinc-300 dark:fill-zinc-500" />
          <rect x="17" y="34" width="18" height="2.5" rx="1" className="fill-zinc-300 dark:fill-zinc-500" />
          <circle cx="40" cy="38" r="8" className="fill-emerald-500" />
          <path d="M37 38h6M40 35v6" className="stroke-white" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <div>
          <h1 className="text-xl font-bold sm:text-2xl">Pick a service or request a custom one.</h1>
          <p className="mt-0.5 text-sm text-zinc-500">
            We handle international payments so you don&apos;t have to.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        {/* LEFT — Official Services */}
        <div className="space-y-5">
          <div className="relative w-full">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input type="text" placeholder="Search services..." value={search}
              onChange={(e) => setSearch(e.target.value)} aria-label="Search services"
              className="w-full rounded-lg border border-zinc-300 py-2.5 pl-9 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900" />
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-zinc-300 p-8 text-center dark:border-zinc-700">
              <EmptySearchIllustration className="mx-auto h-20 w-20" />
              <p className="mt-3 font-medium">No services found</p>
              <p className="mt-1 text-sm text-zinc-500">
                {search ? "Try a different search or request a custom service." : "New services added regularly."}
              </p>
              {search && <button onClick={() => setSearch("")} className="mt-2 text-sm font-medium text-emerald-600 hover:underline">Clear search</button>}
            </div>
          ) : (
            <div className="space-y-5">
              {grouped.map((group) => (
                <section key={group.label}>
                  <h2 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    <span className="text-emerald-600 dark:text-emerald-400">{group.icon}</span>
                    {group.label}
                  </h2>
                  <div className="space-y-1.5">
                    {group.items.map((b) => (
                      <div key={b.id}>
                        <button onClick={() => handleSelect(b.id)}
                          className={`flex w-full items-center gap-3 rounded-lg border px-3.5 py-2.5 text-left transition ${
                            selectedId === b.id
                              ? "border-emerald-400 bg-emerald-50/50 dark:border-emerald-700 dark:bg-emerald-950/20"
                              : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700"
                          }`}>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium">{b.name}</p>
                            <p className="truncate text-xs text-zinc-400">{b.description}</p>
                          </div>
                          <ChevronRight size={14} className={`shrink-0 text-zinc-400 transition ${selectedId === b.id ? "rotate-90" : ""}`} />
                        </button>

                        {/* Inline amount form */}
                        {selectedId === b.id && (
                          <div className="ml-2 mt-1.5 rounded-lg border border-emerald-200 bg-emerald-50/30 p-3.5 dark:border-emerald-800 dark:bg-emerald-950/10">
                            <div className="flex items-center justify-between">
                              <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Enter your amount (EUR)</p>
                              <button onClick={() => setSelectedId(null)} className="text-zinc-400 hover:text-zinc-600"><X size={14} /></button>
                            </div>
                            <div className="mt-2 flex gap-2">
                              <div className="relative flex-1">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400">€</span>
                                <input type="number" min="1" step="any" placeholder={b.amount > 0 ? b.amount.toFixed(2) : "0.00"}
                                  value={amount} onChange={(e) => setAmount(e.target.value)} autoFocus
                                  className="w-full rounded-md border border-zinc-300 py-2 pl-7 pr-3 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900" />
                              </div>
                              <Link href={`/payments?bookingId=${b.id}&amount=${amount || b.amount}&currency=EUR`}
                                className="shrink-0 rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 active:scale-[0.98]">
                                Pay →
                              </Link>
                            </div>
                            {eurRate > 0 && amount && (
                              <div className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500">
                                <Calculator size={12} />
                                <span>≈ <span className="font-semibold text-emerald-600 dark:text-emerald-400">{parseFloat(etbAmount).toLocaleString()} ETB</span></span>
                                <span className="text-zinc-400">(1 EUR = {eurRate.toFixed(2)} ETB)</span>
                              </div>
                            )}
                            {rateError && (
                              <p className="mt-2 text-xs text-amber-600 dark:text-amber-400">⚠️ Exchange rate unavailable. ETB conversion not shown.</p>
                            )}
                            {b.otherDetails && (
                              <p className="mt-2 text-xs text-zinc-400">ℹ️ {b.otherDetails}</p>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT — Custom Service Request */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <CustomServiceForm eurRate={eurRate} rateError={rateError} />
        </div>
      </div>
    </div>
  );
}

function CustomServiceForm({ eurRate, rateError }: { eurRate: number; rateError: boolean }) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [form, setForm] = useState({
    serviceName: "",
    website: "",
    amount: "",
    currency: "EUR",
    email: user?.email || "",
    fullName: user?.name || "",
    details: "",
    urgency: "normal",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const etbAmount = form.amount && eurRate ? (parseFloat(form.amount) * eurRate).toFixed(2) : "";

  const update = (field: string, value: string) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!isValidEmail(form.email)) { setError("Please enter a valid email."); return; }
    const name = sanitizeInput(form.serviceName);
    const details = sanitizeInput(form.details);
    if (name.length < 3) { setError("Please enter the service name."); return; }
    if (details.length < 10) { setError("Please provide more details (at least 10 characters)."); return; }

    setLoading(true);
    try {
      await api.contact.submit({
        email: form.email.trim(),
        message: [
          "[CUSTOM SERVICE REQUEST]",
          `Name: ${form.fullName}`,
          `Service: ${name}`,
          `Website/Platform: ${form.website || "N/A"}`,
          `Amount: ${form.amount ? `${form.currency} ${form.amount}` : "Not specified"}`,
          `Urgency: ${form.urgency}`,
          `Details: ${details}`,
        ].join("\n"),
      });
      toast("Request submitted! We'll get back to you within 24 hours.", "success");
      setForm((prev) => ({ ...prev, serviceName: "", website: "", amount: "", details: "", urgency: "normal" }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send request.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
      <h2 className="text-base font-semibold sm:text-lg">Request a Custom Service</h2>
      <p className="mt-1 text-xs text-zinc-500">
        Need something not listed? Tell us what to pay and we&apos;ll handle it.
      </p>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        {error && (
          <div className="rounded-lg bg-red-50 p-2.5 dark:bg-red-900/20" role="alert">
            <p className="text-xs text-red-600">{error}</p>
          </div>
        )}

        <div>
          <label className="mb-1 block text-xs font-medium text-zinc-500">Your Full Name</label>
          <input type="text" required value={form.fullName} onChange={(e) => update("fullName", e.target.value)}
            placeholder="John Doe"
            className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900" />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-zinc-500">Your Email</label>
          <input type="email" required value={form.email} onChange={(e) => update("email", e.target.value)}
            placeholder="you@email.com"
            className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900" />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-zinc-500">Service / What to Pay</label>
          <input type="text" required value={form.serviceName} onChange={(e) => update("serviceName", e.target.value)}
            placeholder="e.g. Duolingo Plus, University deposit..."
            className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900" />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-zinc-500">Website / Platform (optional)</label>
          <input type="url" value={form.website} onChange={(e) => update("website", e.target.value)}
            placeholder="https://example.com"
            className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900" />
        </div>

        <div className="grid grid-cols-[1fr_80px] gap-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-500">Amount (optional)</label>
            <input type="number" min="0" step="any" value={form.amount} onChange={(e) => update("amount", e.target.value)}
              placeholder="0.00"
              className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-500">Currency</label>
            <select value={form.currency} onChange={(e) => update("currency", e.target.value)}
              className="w-full rounded-md border border-zinc-300 px-2 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900">
              <option value="EUR">EUR</option>
              <option value="USD">USD</option>
              <option value="GBP">GBP</option>
              <option value="SAR">SAR</option>
            </select>
          </div>
        </div>

        {eurRate > 0 && form.amount && (
          <div className="flex items-center gap-1.5 rounded-md bg-emerald-50 px-3 py-2 text-xs dark:bg-emerald-950/20">
            <Calculator size={12} className="text-emerald-600" />
            <span>≈ <span className="font-semibold text-emerald-600 dark:text-emerald-400">{parseFloat(etbAmount).toLocaleString()} ETB</span></span>
          </div>
        )}

        <div>
          <label className="mb-1 block text-xs font-medium text-zinc-500">Urgency</label>
          <div className="flex gap-2">
            {(["normal", "urgent", "flexible"] as const).map((u) => (
              <button key={u} type="button" onClick={() => update("urgency", u)}
                className={`flex-1 rounded-md border px-2 py-1.5 text-xs font-medium capitalize transition ${
                  form.urgency === u
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400"
                    : "border-zinc-200 text-zinc-500 hover:border-zinc-300 dark:border-zinc-700"
                }`}>
                {u === "urgent" ? "🔥 Urgent" : u === "flexible" ? "🕐 Flexible" : "📅 Normal"}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-zinc-500">Details & Instructions</label>
          <textarea required rows={4} value={form.details} onChange={(e) => update("details", e.target.value)}
            placeholder="Tell us everything we need to know: what to pay, account details, login info, deadlines, special instructions..."
            className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900" />
        </div>

        <button disabled={loading}
          className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-50">
          <Send size={14} /> {loading ? "Sending..." : "Submit Request"}
        </button>

        <p className="text-center text-xs text-zinc-400">
          We&apos;ll review your request and contact you within 24 hours.
        </p>
      </form>
    </div>
  );
}

export default function BookingPage() {
  return (
    <AuthGuard>
      <BookingContent />
    </AuthGuard>
  );
}
