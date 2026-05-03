"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useEffect, useRef, useState } from "react";
import FadeIn from "@/components/FadeIn";
import TypingEffect from "@/components/TypingEffect";
import {
  GraduationCap, CreditCard, Briefcase, Gamepad2, Ship,
  Home as HomeIcon, Plane, ArrowRight, Star,
  UserPlus, Upload, CheckCircle,
} from "lucide-react";

const serviceIcons = [
  { icon: <GraduationCap size={22} />, label: "Study Abroad", color: "text-indigo-600 bg-indigo-50 dark:text-indigo-400 dark:bg-indigo-950/40" },
  { icon: <CreditCard size={22} />, label: "Subscriptions", color: "text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/40" },
  { icon: <Briefcase size={22} />, label: "Freelancer Tools", color: "text-violet-600 bg-violet-50 dark:text-violet-400 dark:bg-violet-950/40" },
  { icon: <Gamepad2 size={22} />, label: "Gaming", color: "text-rose-600 bg-rose-50 dark:text-rose-400 dark:bg-rose-950/40" },
  { icon: <Ship size={22} />, label: "Shopping", color: "text-orange-600 bg-orange-50 dark:text-orange-400 dark:bg-orange-950/40" },
  { icon: <HomeIcon size={22} />, label: "Relocation", color: "text-sky-600 bg-sky-50 dark:text-sky-400 dark:bg-sky-950/40" },
  { icon: <Plane size={22} />, label: "Travel", color: "text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/40" },
];

const steps = [
  { icon: <UserPlus size={22} />, title: "Sign Up", desc: "Create your free account." },
  { icon: <CreditCard size={22} />, title: "Request Service", desc: "Tell us what you need to pay." },
  { icon: <Upload size={22} />, title: "Pay & Upload", desc: "Pay via Telebirr or CBE and upload proof." },
  { icon: <CheckCircle size={22} />, title: "Done", desc: "We handle your international payment." },
];

const testimonials = [
  { name: "Abebe K.", role: "Student in Germany", text: "Global Pass made paying my tuition so easy. I used to struggle with international transfers, but now it takes minutes.", stars: 5 },
  { name: "Sara M.", role: "Freelancer", text: "I needed to pay for JetBrains and LinkedIn Premium. They handled everything within a day. Highly recommend!", stars: 5 },
  { name: "Daniel T.", role: "Online Shopper", text: "Bought electronics from Amazon through Global Pass. The process was smooth and the support team was very responsive.", stars: 4 },
];

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1200;
          const start = performance.now();
          const animate = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            setCount(Math.floor((1 - Math.pow(1 - progress, 3)) * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <div ref={ref} className="text-2xl font-bold text-gradient sm:text-3xl">{count}{suffix}</div>;
}

function TestimonialCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActive((i) => (i + 1) % testimonials.length), 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative mx-auto max-w-md">
      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white/60 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/60">
        {testimonials.map((t, i) => (
          <div key={t.name} className={`p-5 transition-all duration-500 ${i === active ? "block animate-fade-up" : "hidden"}`}>
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star key={j} size={12} className={j < t.stars ? "fill-amber-400 text-amber-400" : "text-zinc-200 dark:text-zinc-700"} />
              ))}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">&ldquo;{t.text}&rdquo;</p>
            <div className="mt-3 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                {t.name.charAt(0)}
              </div>
              <div>
                <p className="text-xs font-medium">{t.name}</p>
                <p className="text-[11px] text-zinc-400">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex justify-center gap-1.5">
        {testimonials.map((_, i) => (
          <button key={i} onClick={() => setActive(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-5 bg-emerald-500" : "w-1.5 bg-zinc-300 dark:bg-zinc-600"}`}
            aria-label={`Show testimonial ${i + 1}`} />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="relative min-h-screen space-y-20 pb-16 sm:space-y-28">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-emerald-950/20 dark:via-black dark:to-teal-950/20" />

      {/* ── Hero ── */}
      <section className="relative overflow-hidden pt-12 text-center sm:pt-24">
        <div className="pointer-events-none absolute inset-0 hidden xl:block" aria-hidden="true">
          <div className="absolute left-[5%] top-20 animate-float-slow rounded-full border border-indigo-200 bg-white/80 px-5 py-2.5 shadow-sm backdrop-blur-sm dark:border-indigo-800 dark:bg-zinc-800/80">
            <span className="flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400"><GraduationCap size={18} /> Study Abroad</span>
          </div>
          <div className="absolute left-[3%] top-48 animate-float-slow rounded-full border border-sky-200 bg-white/80 px-5 py-2.5 shadow-sm backdrop-blur-sm [animation-delay:1.2s] dark:border-sky-800 dark:bg-zinc-800/80">
            <span className="flex items-center gap-2 text-sm font-semibold text-sky-600 dark:text-sky-400"><HomeIcon size={18} /> Relocation</span>
          </div>
          <div className="absolute right-[5%] top-24 animate-float-slow rounded-full border border-orange-200 bg-white/80 px-5 py-2.5 shadow-sm backdrop-blur-sm [animation-delay:0.6s] dark:border-orange-800 dark:bg-zinc-800/80">
            <span className="flex items-center gap-2 text-sm font-semibold text-orange-600 dark:text-orange-400"><Ship size={18} /> Shopping</span>
          </div>
          <div className="absolute right-[3%] top-52 animate-float-slow rounded-full border border-violet-200 bg-white/80 px-5 py-2.5 shadow-sm backdrop-blur-sm [animation-delay:1.8s] dark:border-violet-800 dark:bg-zinc-800/80">
            <span className="flex items-center gap-2 text-sm font-semibold text-violet-600 dark:text-violet-400"><Briefcase size={18} /> Certifications</span>
          </div>
        </div>

        <div className="mx-auto max-w-2xl space-y-5 px-4 sm:space-y-6">
          {user && (
            <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
              Welcome back, {user.name}
            </p>
          )}

          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Your Gateway for{" "}
            <TypingEffect />
          </h1>

          <p className="mx-auto max-w-xl text-base leading-relaxed text-zinc-500 sm:text-lg dark:text-zinc-400">
            We help Ethiopians pay for international services — tuition, subscriptions,
            shopping, and more. Pay via Telebirr or CBE, we handle the rest.
          </p>

          <div className="flex flex-col items-center gap-3 pt-1 sm:flex-row sm:justify-center">
            {!user ? (
              <>
                <Link href="/signup" className="btn-glow w-full rounded-full bg-emerald-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 sm:w-auto">
                  Get Started <ArrowRight size={14} className="ml-1 inline" />
                </Link>
                <Link href="/login" className="w-full rounded-full border border-zinc-200 px-7 py-3 text-sm font-semibold transition hover:bg-zinc-50 active:scale-[0.98] sm:w-auto dark:border-zinc-700 dark:hover:bg-zinc-900">
                  Log In
                </Link>
              </>
            ) : (
              <Link href="/booking" className="btn-glow w-full rounded-full bg-emerald-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 sm:w-auto">
                Request a Service <ArrowRight size={14} className="ml-1 inline" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <FadeIn>
        <section className="mx-auto max-w-3xl px-4">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">How It Works</p>
          <h2 className="mt-2 text-center text-2xl font-bold sm:text-3xl">Simple & Fast</h2>

          <div className="relative mt-10 grid grid-cols-2 gap-6 sm:gap-4 lg:grid-cols-4">
            <div className="pointer-events-none absolute top-8 left-[12.5%] right-[12.5%] hidden h-px bg-gradient-to-r from-emerald-200 via-emerald-300 to-emerald-200 dark:from-emerald-800 dark:via-emerald-700 dark:to-emerald-800 lg:block" aria-hidden="true" />

            {steps.map((s, i) => (
              <div key={s.title} className="relative flex flex-col items-center text-center">
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-emerald-600 shadow-sm ring-1 ring-zinc-200 transition hover:shadow-md hover:ring-emerald-300 dark:bg-zinc-800 dark:text-emerald-400 dark:ring-zinc-700 dark:hover:ring-emerald-600">
                  {s.icon}
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-bold text-white">{i + 1}</span>
                </div>
                <h3 className="mt-3 text-sm font-semibold">{s.title}</h3>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* ── Services ── */}
      <FadeIn>
        <section className="px-4">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">What We Cover</p>
          <h2 className="mt-2 text-center text-2xl font-bold sm:text-3xl">Some of Our Services</h2>
          <p className="mx-auto mt-2 max-w-md text-center text-sm text-zinc-500 dark:text-zinc-400">
            Need something not listed? No problem — just request it and we&apos;ll handle it.
          </p>

          <div className="mx-auto mt-8 flex max-w-xl flex-wrap justify-center gap-3 sm:gap-4">
            {serviceIcons.map((s) => (
              <div key={s.label} className="group flex flex-col items-center gap-2 rounded-xl p-3 transition hover:bg-white hover:shadow-sm dark:hover:bg-zinc-800/60">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl transition group-hover:scale-110 ${s.color}`}>
                  {s.icon}
                </div>
                <span className="text-[11px] font-medium text-zinc-600 dark:text-zinc-400 sm:text-xs">{s.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 text-center">
            <Link href="/booking" className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600 transition hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300">
              Request a service <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      </FadeIn>

      {/* ── Social Proof ── */}
      <FadeIn>
        <section className="mx-auto max-w-4xl px-4">
          <div className="rounded-2xl bg-zinc-50/80 p-6 backdrop-blur-sm sm:rounded-3xl sm:p-10 dark:bg-zinc-900/50">
            <div className="flex items-center justify-center gap-8 text-center sm:gap-14">
              <div>
                <AnimatedCounter target={50} suffix="+" />
                <p className="mt-0.5 text-xs text-zinc-500">Transactions</p>
              </div>
              <div className="h-8 w-px bg-zinc-200 dark:bg-zinc-700" />
              <div>
                <AnimatedCounter target={30} suffix="+" />
                <p className="mt-0.5 text-xs text-zinc-500">Users</p>
              </div>
              <div className="h-8 w-px bg-zinc-200 dark:bg-zinc-700" />
              <div>
                <div className="text-2xl font-bold text-gradient sm:text-3xl">&lt;24h</div>
                <p className="mt-0.5 text-xs text-zinc-500">Response</p>
              </div>
            </div>

            <div className="mt-8">
              <TestimonialCarousel />
            </div>
          </div>
        </section>
      </FadeIn>

      {/* ── CTA ── */}
      <FadeIn>
        <section className="mx-auto max-w-3xl overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-700 px-6 py-10 text-center text-white sm:rounded-3xl sm:py-14 dark:from-emerald-700 dark:to-emerald-800">
          <h2 className="text-2xl font-bold sm:text-3xl">Ready to Get Started?</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-emerald-100 sm:text-base">
            Join Ethiopians who trust Global Pass for their international payments.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            {!user ? (
              <>
                <Link href="/signup" className="w-full rounded-full bg-white px-7 py-3 text-sm font-semibold text-emerald-700 shadow-lg transition hover:bg-emerald-50 hover:shadow-xl active:scale-[0.98] sm:w-auto">
                  Create Free Account <ArrowRight size={14} className="ml-1 inline" />
                </Link>
                <Link href="/login" className="w-full rounded-full border border-white/30 px-7 py-3 text-sm font-semibold transition hover:bg-white/10 active:scale-[0.98] sm:w-auto">
                  Log In
                </Link>
              </>
            ) : (
              <Link href="/booking" className="w-full rounded-full bg-white px-7 py-3 text-sm font-semibold text-emerald-700 shadow-lg transition hover:bg-emerald-50 hover:shadow-xl active:scale-[0.98] sm:w-auto">
                Request a Service <ArrowRight size={14} className="ml-1 inline" />
              </Link>
            )}
          </div>
        </section>
      </FadeIn>
    </div>
  );
}
