"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";

const services = [
  {
    icon: "🎓",
    title: "Study Abroad Payments",
    items: [
      "Tuition fee payments",
      "University deposit payments",
      "Application fee payments",
      "Exam registrations (IELTS, TOEFL, GRE)",
      "Student housing reservation payments",
    ],
  },
  {
    icon: "💳",
    title: "Digital Subscription Payments",
    items: [
      "Netflix / Spotify",
      "Adobe / Microsoft / Canva",
      "AI tools subscriptions",
      "App Store / Google Play",
      "Domains & hosting renewals",
      "Online course subscriptions",
    ],
  },
  {
    icon: "🏥",
    title: "Medical Payments",
    items: [
      "Hospital deposits abroad",
      "Treatment payments",
      "Health insurance fees",
      "Online doctor consultations",
      "Medicine import payments",
    ],
  },
  {
    icon: "🏢",
    title: "Business Payments",
    items: [
      "Supplier payments",
      "Inventory purchases",
      "Machinery & equipment imports",
      "Consultant fees",
      "Franchise & SaaS tool payments",
    ],
  },
  {
    icon: "🚢",
    title: "Import & Trade Services",
    items: [
      "Shipping payments",
      "Freight forwarding fees",
      "Customs agent fees",
      "Warehousing in Europe",
      "Product sample purchases",
    ],
  },
  {
    icon: "🏠",
    title: "Relocation & Setup Payments",
    items: [
      "Accommodation booking deposits",
      "Temporary housing reservations",
      "Transport card setup fees",
      "SIM / onboarding service payments",
    ],
  },
];

const whyUs = [
  { icon: "🇪🇹", text: "Built for Ethiopian users" },
  { icon: "💱", text: "Solves foreign currency payment barriers" },
  { icon: "🔒", text: "Secure payment process" },
  { icon: "⚡", text: "Fast delivery" },
  { icon: "🤝", text: "Trusted support team" },
  { icon: "💬", text: "Transparent communication" },
  { icon: "🌍", text: "Reliable international network" },
];

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="relative min-h-screen space-y-24 pb-16">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-emerald-100 via-teal-50 to-green-100 dark:from-emerald-950/30 dark:via-black dark:to-teal-950/30" />
      {/* Hero */}
      <section className="relative overflow-hidden pt-12 text-center sm:pt-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50 to-transparent dark:from-emerald-950/20 dark:to-transparent" />
        <div className="mx-auto max-w-3xl space-y-6 px-4">
          {user && (
            <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
              Welcome back, {user.name} 👋
            </p>
          )}
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Your Trusted Gateway for{" "}
            <span className="text-emerald-600 dark:text-emerald-400">
              Global Payments
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            Many important global services require foreign currency payments that
            are difficult to access locally. We help Ethiopian students, families,
            professionals, and businesses complete these payments smoothly and
            safely.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {!user ? (
              <>
                <Link
                  href="/signup"
                  className="rounded-full bg-emerald-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-700"
                >
                  Create Account
                </Link>
                <Link
                  href="/login"
                  className="rounded-full border border-zinc-300 px-7 py-3 text-sm font-semibold transition hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900"
                >
                  Log In
                </Link>
              </>
            ) : (
              <Link
                href="/booking"
                className="rounded-full bg-emerald-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-700"
              >
                Browse Services
              </Link>
            )}
          </div>

          {/* Contact shortcuts */}
          <div className="flex flex-wrap justify-center gap-4 pt-4 text-sm text-zinc-500">
            <a href="https://wa.me/251900000000" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600">💬 WhatsApp</a>
            <a href="https://t.me/globalpass" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600">✈️ Telegram</a>
            <a href="mailto:support@globalpass.com" className="hover:text-emerald-600">📧 Email</a>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="space-y-10">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            What We Offer
          </p>
          <h2 className="mt-2 text-3xl font-bold">Core Services</h2>
          <p className="mx-auto mt-3 max-w-xl text-zinc-500">
            We bridge Africa and Europe by making global opportunities easier,
            safer, and more accessible.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="group rounded-2xl border border-zinc-200 p-6 transition hover:border-emerald-300 hover:shadow-md dark:border-zinc-800 dark:hover:border-emerald-800"
            >
              <div className="text-3xl">{s.icon}</div>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <ul className="mt-3 space-y-1.5">
                {s.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400"
                  >
                    <span className="mt-1 text-emerald-500">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="rounded-3xl bg-zinc-50 px-6 py-16 dark:bg-zinc-900/50">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Why Global Pass
          </p>
          <h2 className="mt-2 text-3xl font-bold">Why Choose Us</h2>
        </div>
        <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((w) => (
            <div
              key={w.text}
              className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm dark:bg-zinc-800"
            >
              <span className="text-2xl">{w.icon}</span>
              <span className="text-sm font-medium">{w.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          Our Mission
        </p>
        <h2 className="mt-2 text-3xl font-bold">
          Bridging Africa & Europe
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          To bridge Africa and Europe by making global opportunities easier,
          safer, and more accessible — through reliable guidance, transparent
          support, and smooth payment coordination.
        </p>
      </section>

      {/* CTA */}
      <section className="rounded-3xl bg-emerald-600 px-6 py-16 text-center text-white dark:bg-emerald-700">
        <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
        <p className="mx-auto mt-3 max-w-lg text-emerald-100">
          Join thousands of Ethiopians who trust Global Pass for their
          international payment needs.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {!user ? (
            <>
              <Link
                href="/signup"
                className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
              >
                Create Free Account
              </Link>
              <Link
                href="/login"
                className="rounded-full border border-white/30 px-7 py-3 text-sm font-semibold transition hover:bg-white/10"
              >
                Log In
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/booking"
                className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
              >
                Browse Services
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/30 px-7 py-3 text-sm font-semibold transition hover:bg-white/10"
              >
                Contact Us
              </Link>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
