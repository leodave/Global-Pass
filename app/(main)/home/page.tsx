"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { GraduationCap, CreditCard, Briefcase, Gamepad2, Ship, Home as HomeIcon, Plane, HelpCircle, Flag, ArrowLeftRight, Lock, Zap, Handshake, MessageCircle, Globe, Send, Mail, Check } from "lucide-react";
import { ReactNode } from "react";

const services: { icon: ReactNode; title: string; items: string[] }[] = [
  {
    icon: <GraduationCap size={28} />,
    title: "Study Abroad Payments",
    items: ["Tuition fee payments", "University deposit payments", "Application fee payments", "Exam registrations (IELTS, TOEFL, GRE)", "Student housing reservation payments"],
  },
  {
    icon: <CreditCard size={28} />,
    title: "Digital Subscription Payments",
    items: ["Netflix / Spotify", "Adobe / Microsoft / Canva", "AI tools subscriptions", "App Store / Google Play", "Domains & hosting renewals", "Online course subscriptions"],
  },
  {
    icon: <Briefcase size={28} />,
    title: "Freelancer & Remote Work",
    items: ["Freelance platform fees (Upwork, Fiverr)", "Developer tools (JetBrains, Vercel)", "Portfolio & domain hosting", "Professional certifications", "LinkedIn Premium"],
  },
  {
    icon: <Gamepad2 size={28} />,
    title: "Gaming & Entertainment",
    items: ["PlayStation / Xbox store purchases", "Steam game purchases", "In-game currency (Fortnite, FIFA)", "YouTube Premium / Disney+", "Streaming upgrades & add-ons"],
  },
  {
    icon: <Ship size={28} />,
    title: "Online Shopping & Delivery",
    items: ["Amazon / AliExpress / eBay purchases", "Personal electronics & gadgets", "Books & study materials", "Clothing & fashion items", "Shipping & forwarding fees"],
  },
  {
    icon: <HomeIcon size={28} />,
    title: "Relocation & Setup Payments",
    items: ["Accommodation booking deposits", "Temporary housing reservations", "Transport card setup fees", "SIM / onboarding service payments"],
  },
  {
    icon: <Plane size={28} />,
    title: "Travel & Hotel Bookings",
    items: ["International flight bookings", "Hotel reservations (Booking.com, Airbnb)", "Travel insurance payments", "Event & conference tickets", "Car rental reservations"],
  },
  {
    icon: <HelpCircle size={28} />,
    title: "Other / Custom Payment",
    items: ["Any international payment you need", "Tell us what to pay and we handle it", "Donations & crowdfunding", "One-time or recurring payments", "Personalized support for unique requests"],
  },
];

const whyUs: { icon: ReactNode; text: string }[] = [
  { icon: <Flag size={20} />, text: "Built for Ethiopian users" },
  { icon: <ArrowLeftRight size={20} />, text: "Solves foreign currency payment barriers" },
  { icon: <Lock size={20} />, text: "Secure payment process" },
  { icon: <Zap size={20} />, text: "Fast delivery" },
  { icon: <Handshake size={20} />, text: "Trusted support team" },
  { icon: <MessageCircle size={20} />, text: "Transparent communication" },
  { icon: <Globe size={20} />, text: "Reliable international network" },
];

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="relative min-h-screen space-y-16 pb-16 sm:space-y-24">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-emerald-100 via-teal-50 to-green-100 dark:from-emerald-950/30 dark:via-black dark:to-teal-950/30" />

      {/* Hero */}
      <section className="relative overflow-hidden pt-8 text-center sm:pt-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50 to-transparent dark:from-emerald-950/20 dark:to-transparent" />
        <div className="mx-auto max-w-3xl space-y-5 px-4 sm:space-y-6">
          {user && (
            <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
              Welcome back, {user.name}
            </p>
          )}
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Your Trusted Gateway for{" "}
            <span className="text-emerald-600 dark:text-emerald-400">Global Payments</span>
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
            Many important global services require foreign currency payments that
            are difficult to access locally. We help Ethiopian students, families,
            professionals, and businesses complete these payments smoothly and safely.
          </p>
          <div className="flex flex-col items-center gap-3 pt-2 sm:flex-row sm:justify-center">
            {!user ? (
              <>
                <Link href="/signup" className="w-full rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-700 active:scale-[0.98] sm:w-auto">
                  Create Account
                </Link>
                <Link href="/login" className="w-full rounded-full border border-zinc-300 px-7 py-3.5 text-sm font-semibold transition hover:bg-zinc-50 active:scale-[0.98] sm:w-auto dark:border-zinc-700 dark:hover:bg-zinc-900">
                  Log In
                </Link>
              </>
            ) : (
              <Link href="/booking" className="w-full rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-700 active:scale-[0.98] sm:w-auto">
                Browse Services
              </Link>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-4 text-sm text-zinc-500">
            <a href="https://wa.me/34623294239" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 py-1 hover:text-emerald-600"><MessageCircle size={14} /> WhatsApp</a>
            <a href="https://t.me/+34623294239" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 py-1 hover:text-emerald-600"><Send size={14} /> Telegram</a>
            <a href="https://mail.google.com/mail/?fs=1&to=globalpass1252@gmail.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 py-1 hover:text-emerald-600"><Mail size={14} /> Email</a>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="space-y-8 sm:space-y-10">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 sm:text-sm dark:text-emerald-400">What We Offer</p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Core Services</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-500 sm:text-base">
            We bridge Africa and Europe by making global opportunities easier, safer, and more accessible.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="group rounded-2xl border border-zinc-200 p-5 transition hover:border-emerald-300 hover:shadow-md sm:p-6 dark:border-zinc-800 dark:hover:border-emerald-800">
              <div className="text-emerald-600 dark:text-emerald-400">{s.icon}</div>
              <h3 className="mt-2 text-base font-semibold sm:mt-3 sm:text-lg">{s.title}</h3>
              <ul className="mt-2 space-y-1 sm:mt-3 sm:space-y-1.5">
                {s.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <Check size={14} className="mt-0.5 shrink-0 text-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="rounded-2xl bg-zinc-50 px-4 py-10 sm:rounded-3xl sm:px-6 sm:py-16 dark:bg-zinc-900/50">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 sm:text-sm dark:text-emerald-400">Why Global Pass</p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Why Choose Us</h2>
        </div>
        <div className="mx-auto mt-8 grid max-w-4xl gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {whyUs.map((w) => (
            <div key={w.text} className="flex items-center gap-3 rounded-xl bg-white p-3.5 shadow-sm sm:p-4 dark:bg-zinc-800">
              <span className="text-emerald-600 dark:text-emerald-400">{w.icon}</span>
              <span className="text-sm font-medium">{w.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-2xl px-2 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 sm:text-sm dark:text-emerald-400">Our Mission</p>
        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Bridging Africa & Europe</h2>
        <p className="mt-3 text-base leading-relaxed text-zinc-600 sm:mt-4 sm:text-lg dark:text-zinc-400">
          To bridge Africa and Europe by making global opportunities easier,
          safer, and more accessible — through reliable guidance, transparent
          support, and smooth payment coordination.
        </p>
      </section>

      {/* CTA */}
      <section className="rounded-2xl bg-emerald-600 px-4 py-10 text-center text-white sm:rounded-3xl sm:px-6 sm:py-16 dark:bg-emerald-700">
        <h2 className="text-2xl font-bold sm:text-3xl">Ready to Get Started?</h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-emerald-100 sm:text-base">
          Join thousands of Ethiopians who trust Global Pass for their international payment needs.
        </p>
        <div className="mt-6 flex flex-col items-center gap-3 sm:mt-8 sm:flex-row sm:justify-center">
          {!user ? (
            <>
              <Link href="/signup" className="w-full rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50 active:scale-[0.98] sm:w-auto">
                Create Free Account
              </Link>
              <Link href="/login" className="w-full rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold transition hover:bg-white/10 active:scale-[0.98] sm:w-auto">
                Log In
              </Link>
            </>
          ) : (
            <>
              <Link href="/booking" className="w-full rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50 active:scale-[0.98] sm:w-auto">
                Browse Services
              </Link>
              <Link href="/contact" className="w-full rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold transition hover:bg-white/10 active:scale-[0.98] sm:w-auto">
                Contact Us
              </Link>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
