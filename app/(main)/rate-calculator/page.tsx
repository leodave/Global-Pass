"use client";

import { useState, useEffect } from "react";
import { RateCardSkeleton, Skeleton } from "@/components/Skeleton";
import { ArrowLeftRight } from "lucide-react";

const CURRENCIES = ["EUR", "USD", "GBP", "SAR"] as const;
const FLAGS: Record<string, string> = { USD: "🇺🇸", EUR: "🇪🇺", GBP: "🇬🇧", SAR: "🇸🇦" };

export default function RateCalculatorPage() {
  const [currency, setCurrency] = useState("EUR");
  const [amount, setAmount] = useState("");
  const [rates, setRates] = useState<Record<string, number>>({});
  const [dailyChange, setDailyChange] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchRates = () => {
    fetch("/api/rates")
      .then((res) => res.json())
      .then((data) => {
        if (data.allLastprice) {
          setRates(data.allLastprice);
          setDailyChange(data.dailyPercentage || 0);
          setLastUpdated(new Date());
          setError("");
        }
        setLoading(false);
      })
      .catch(() => { setError("Failed to load rates."); setLoading(false); });
  };

  useEffect(() => {
    fetchRates();
    const interval = setInterval(fetchRates, 60_000);
    return () => clearInterval(interval);
  }, []);

  const rate = rates[currency] || 0;
  const result = amount && rate ? (parseFloat(amount) * rate).toFixed(2) : "";

  return (
    <div className="mx-auto max-w-lg space-y-6 py-8">
      <div className="text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400">
          <ArrowLeftRight size={24} />
        </div>
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          Live Rates
        </p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Rate Calculator</h1>
        <p className="mt-2 text-sm text-zinc-500">Real-time parallel market rates</p>
      </div>

      {loading ? (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => <RateCardSkeleton key={i} />)}
          </div>
          <Skeleton className="mx-auto h-6 w-40 rounded-full" />
          <div className="rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="mt-4 h-4 w-20" />
            <Skeleton className="mt-2 h-12 w-full rounded-lg" />
          </div>
        </>
      ) : error ? (
        <div className="rounded-xl border border-red-200 p-6 text-center dark:border-red-800">
          <p className="text-sm text-red-600">⚠️ {error}</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CURRENCIES.map((c) => (
              <button key={c} onClick={() => setCurrency(c)}
                className={`rounded-xl border p-3 text-center transition ${currency === c
                  ? "border-emerald-500 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/30"
                  : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700"}`}>
                <p className="text-lg">{FLAGS[c]}</p>
                <p className="text-xs font-semibold text-zinc-500">{c}</p>
                <p className="mt-1 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                  {rates[c]?.toFixed(2) || "—"}
                </p>
              </button>
            ))}
          </div>

          <div className="text-center">
            <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${dailyChange >= 0
              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
              : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"}`}>
              USD {dailyChange >= 0 ? "▲" : "▼"} {Math.abs(dailyChange).toFixed(2)}% today
            </span>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center gap-2">
              <span className="text-xl">{FLAGS[currency]}</span>
              <p className="text-sm font-medium">{currency} → 🇪🇹 ETB</p>
              <p className="ml-auto text-xs text-zinc-400">1 {currency} = {rate.toFixed(2)} ETB</p>
            </div>

            <div className="mt-4">
              <label htmlFor="amount" className="text-xs font-medium text-zinc-500">Amount in {currency}</label>
              <input id="amount" type="number" min="0" step="any" placeholder="e.g. 100"
                value={amount} onChange={(e) => setAmount(e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-300 px-4 py-3 text-lg focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-800" />
            </div>

            {result && (
              <div className="mt-4 rounded-xl bg-emerald-50 p-4 dark:bg-emerald-950/30">
                <p className="text-xs text-zinc-500">You get approximately</p>
                <p className="mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {parseFloat(result).toLocaleString()} ETB
                </p>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 40 40" fill="none" className="h-9 w-9 shrink-0" aria-hidden="true">
                <rect width="40" height="40" rx="10" className="fill-amber-50 dark:fill-amber-950/30" />
                <path d="M12 28V14l8-4 8 4v14l-8 4-8-4z" className="fill-amber-400/20 stroke-amber-500" strokeWidth="1.5" />
                <path d="M20 10v18M12 14l8 4 8-4" className="stroke-amber-500" strokeWidth="1.5" />
              </svg>
              <div className="text-xs text-zinc-500">
                <p className="font-medium text-zinc-700 dark:text-zinc-300">Rates update every 60 seconds</p>
                <p>These are parallel market rates. Actual rates may vary at time of payment processing.</p>
              </div>
            </div>
          </div>

        </>
      )}
    </div>
  );
}
