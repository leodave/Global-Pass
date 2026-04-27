"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useEffect, useRef, useState, ReactNode } from "react";
import {
  GraduationCap, CreditCard, Briefcase, Gamepad2, Ship,
  Home as HomeIcon, Plane, HelpCircle, Flag, ArrowLeftRight,
  Lock, Zap, Handshake, MessageCircle, Globe, Send, Mail,
  Check, Star, UserPlus, Upload, CheckCircle, ArrowRight,
} from "lucide-react";

const services: { icon: ReactNode; title: string; items: string[] }[] = [
  { icon: <GraduationCap size={28} />, title: "Study Abroad Payments", items: ["Tuition fee payments", "University deposit payments", "Application fee payments", "Exam registrations (IELTS, TOEFL, GRE)", "Student housing reservation payments"] },
  { icon: <CreditCard size={28} />, title: "Digital Subscription Payments", items: ["Netflix / Spotify", "Adobe / Microsoft / Canva", "AI tools subscriptions", "App Store / Google Play", "Domains & hosting renewals", "Online course subscriptions"] },
  { icon: <Briefcase size={28} />, title: "Freelancer & Remote Work", items: ["Freelance platform fees (Upwork, Fiverr)", "Developer tools (JetBrains, Vercel)", "Portfolio & domain hosting", "Professional certifications", "LinkedIn Premium"] },
  { icon: <Gamepad2 size={28} />, title: "Gaming & Entertainment", items: ["PlayStation / Xbox store purchases", "Steam game purchases", "In-game currency (Fortnite, FIFA)", "YouTube Premium / Disney+", "Streaming upgrades & add-ons"] },
  { icon: <Ship size={28} />, title: "Online Shopping & Delivery", items: ["Amazon / AliExpress / eBay purchases", "Personal electronics & gadgets", "Books & study materials", "Clothing & fashion items", "Shipping & forwarding fees"] },
  { icon: <HomeIcon size={28} />, title: "Relocation & Setup Payments", items: ["Accommodation booking deposits", "Temporary housing reservations", "Transport card setup fees", "SIM / onboarding service payments"] },
  { icon: <Plane size={28} />, title: "Travel & Hotel Bookings", items: ["International flight bookings", "Hotel reservations (Booking.com, Airbnb)", "Travel insurance payments", "Event & conference tickets", "Car rental reservations"] },
  { icon: <HelpCircle size={28} />, title: "Other / Custom Payment", items: ["Any international payment you need", "Tell us what to pay and we handle it", "Donations & crowdfunding", "One-time or recurring payments", "Personalized support for unique requests"] },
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

const steps = [
  { icon: <UserPlus size={24} />, title: "Create Account", desc: "Sign up in 30 seconds with your name and email." },
  { icon: <CreditCard size={24} />, title: "Pick a Service", desc: "Browse 38+ services or request a custom payment." },
  { icon: <Upload size={24} />, title: "Upload Proof", desc: "Pay locally and upload your payment screenshot." },
  { icon: <CheckCircle size={24} />, title: "We Handle It", desc: "We verify and complete your international payment." },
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
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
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

  return <div ref={ref} className="text-3xl font-bold text-gradient sm:text-4xl">{count}{suffix}</div>;
}

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="relative min-h-screen space-y-16 pb-16 sm:space-y-24">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-emerald-100 via-teal-50 to-green-100 dark:from-emerald-950/30 dark:via-black dark:to-teal-950/30" />

      {/* Hero */}
      <section className="relative overflow-hidden pt-8 text-center sm:pt-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50 to-transparent dark:from-emerald-950/20 dark:to-transparent" />

        {/* Left illustration — Student applying for scholarship */}
        <div className="pointer-events-none absolute -left-28 top-10 hidden w-56 xl:block 2xl:-left-10 2xl:w-64" aria-hidden="true">
          <svg viewBox="-10 0 230 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full drop-shadow-md">
            <rect x="30" y="180" width="160" height="10" rx="5" className="fill-emerald-400 dark:fill-emerald-600" />
            <rect x="55" y="136" width="82" height="46" rx="5" className="fill-white dark:fill-zinc-700" />
            <rect x="55" y="136" width="82" height="46" rx="5" className="stroke-indigo-500 dark:stroke-indigo-400" strokeWidth="2.5" fill="none" />
            <rect x="62" y="143" width="68" height="32" rx="3" className="fill-indigo-100 dark:fill-indigo-900/40" />
            <rect x="68" y="150" width="32" height="4" rx="2" className="fill-emerald-500" />
            <rect x="68" y="158" width="56" height="4" rx="2" className="fill-indigo-400 dark:fill-indigo-500" />
            <rect x="68" y="166" width="42" height="4" rx="2" className="fill-indigo-300 dark:fill-indigo-500" />
            <rect x="45" y="182" width="102" height="8" rx="4" className="fill-zinc-300 dark:fill-zinc-600" />
            <circle cx="110" cy="100" r="22" className="fill-amber-400 dark:fill-amber-500" />
            <circle cx="110" cy="100" r="22" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.5" fill="none" />
            <path d="M88 95c0-14 10-24 22-24s22 10 22 24" className="fill-zinc-900 dark:fill-zinc-200" />
            <circle cx="103" cy="102" r="2.5" className="fill-zinc-800 dark:fill-zinc-900" />
            <circle cx="117" cy="102" r="2.5" className="fill-zinc-800 dark:fill-zinc-900" />
            <path d="M105 110c2 3 8 3 10 0" className="stroke-zinc-700" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <rect x="93" y="122" width="34" height="20" rx="8" className="fill-emerald-500 dark:fill-emerald-400" />
            <g>
              <rect x="14" y="42" width="44" height="7" rx="3.5" className="fill-indigo-600 dark:fill-indigo-400" />
              <polygon points="36,42 24,28 48,28" className="fill-indigo-600 dark:fill-indigo-400" />
              <line x1="36" y1="42" x2="36" y2="58" className="stroke-amber-500" strokeWidth="2.5" />
              <circle cx="36" cy="60" r="3.5" className="fill-amber-500" />
            </g>
            <g>
              <rect x="148" y="55" width="46" height="60" rx="5" className="fill-white dark:fill-zinc-700" />
              <rect x="148" y="55" width="46" height="60" rx="5" className="stroke-orange-500 dark:stroke-orange-400" strokeWidth="2" fill="none" />
              <rect x="155" y="63" width="32" height="5" rx="2.5" className="fill-orange-500" />
              <rect x="155" y="73" width="26" height="3" rx="1.5" className="fill-zinc-400 dark:fill-zinc-500" />
              <rect x="155" y="80" width="30" height="3" rx="1.5" className="fill-zinc-400 dark:fill-zinc-500" />
              <rect x="155" y="87" width="22" height="3" rx="1.5" className="fill-zinc-400 dark:fill-zinc-500" />
              <circle cx="171" cy="103" r="7" className="fill-amber-400" />
              <path d="M171 96.5l2 4.2 4.6.7-3.3 3.2.8 4.6-4.1-2.2-4.1 2.2.8-4.6-3.3-3.2 4.6-.7z" className="fill-white" />
            </g>
            <rect x="30" y="240" width="18" height="5" rx="2.5" className="fill-green-500" />
            <rect x="48" y="240" width="18" height="5" rx="2.5" className="fill-yellow-400" />
            <rect x="66" y="240" width="18" height="5" rx="2.5" className="fill-red-500" />
            <text x="110" y="215" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300" fontSize="13" fontWeight="800" fontFamily="system-ui">Scholarship</text>
            <text x="110" y="230" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400" fontSize="10" fontWeight="600" fontFamily="system-ui">Application</text>
          </svg>
        </div>

        {/* Right illustration — Housing & Relocation */}
        <div className="pointer-events-none absolute -right-28 top-10 hidden w-56 xl:block 2xl:-right-10 2xl:w-64" aria-hidden="true">
          <svg viewBox="-10 0 230 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full drop-shadow-md">
            <rect x="50" y="72" width="120" height="122" rx="8" className="fill-white dark:fill-zinc-700" />
            <rect x="50" y="72" width="120" height="122" rx="8" className="stroke-sky-500 dark:stroke-sky-400" strokeWidth="2.5" fill="none" />
            <path d="M40 74L110 38L180 74" className="stroke-orange-500 dark:stroke-orange-400" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M45 74L110 40L175 74" className="fill-orange-300 dark:fill-orange-600/40" />
            <rect x="145" y="44" width="14" height="24" rx="3" className="fill-red-500 dark:fill-red-400" />
            <rect x="65" y="88" width="24" height="20" rx="3" className="fill-sky-400 dark:fill-sky-500" />
            <rect x="65" y="88" width="24" height="20" rx="3" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.5" fill="none" />
            <line x1="77" y1="88" x2="77" y2="108" className="stroke-white/70" strokeWidth="1" />
            <line x1="65" y1="98" x2="89" y2="98" className="stroke-white/70" strokeWidth="1" />
            <rect x="98" y="88" width="24" height="20" rx="3" className="fill-sky-400 dark:fill-sky-500" />
            <rect x="98" y="88" width="24" height="20" rx="3" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.5" fill="none" />
            <line x1="110" y1="88" x2="110" y2="108" className="stroke-white/70" strokeWidth="1" />
            <rect x="131" y="88" width="24" height="20" rx="3" className="fill-amber-400 dark:fill-amber-500" />
            <rect x="131" y="88" width="24" height="20" rx="3" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.5" fill="none" />
            <rect x="65" y="118" width="24" height="20" rx="3" className="fill-amber-400 dark:fill-amber-500" />
            <rect x="65" y="118" width="24" height="20" rx="3" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.5" fill="none" />
            <rect x="98" y="118" width="24" height="20" rx="3" className="fill-sky-400 dark:fill-sky-500" />
            <rect x="98" y="118" width="24" height="20" rx="3" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.5" fill="none" />
            <rect x="131" y="118" width="24" height="20" rx="3" className="fill-sky-400 dark:fill-sky-500" />
            <rect x="131" y="118" width="24" height="20" rx="3" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.5" fill="none" />
            <rect x="95" y="150" width="30" height="44" rx="4" className="fill-emerald-500 dark:fill-emerald-400" />
            <rect x="95" y="150" width="30" height="44" rx="4" className="stroke-emerald-700 dark:stroke-emerald-300" strokeWidth="2.5" fill="none" />
            <circle cx="120" cy="172" r="3.5" className="fill-amber-400" />
            <rect x="20" y="194" width="180" height="10" rx="5" className="fill-emerald-400 dark:fill-emerald-600" />
            <g>
              <rect x="15" y="158" width="34" height="28" rx="6" className="fill-orange-500 dark:fill-orange-400" />
              <rect x="15" y="158" width="34" height="28" rx="6" className="stroke-orange-700 dark:stroke-orange-300" strokeWidth="2.5" fill="none" />
              <rect x="24" y="152" width="16" height="7" rx="3" className="stroke-orange-700 dark:stroke-orange-300" strokeWidth="2.5" fill="none" />
              <line x1="15" y1="171" x2="49" y2="171" className="stroke-orange-300" strokeWidth="1.5" />
            </g>
            <g>
              <circle cx="185" cy="140" r="11" className="fill-emerald-100 dark:fill-emerald-900/50" />
              <circle cx="185" cy="140" r="11" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.5" fill="none" />
              <circle cx="185" cy="140" r="4" className="fill-emerald-500 dark:fill-emerald-400" />
              <line x1="194" y1="149" x2="206" y2="161" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="3" strokeLinecap="round" />
              <line x1="200" y1="156" x2="206" y2="152" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="3" strokeLinecap="round" />
            </g>
            <g>
              <rect x="172" y="174" width="7" height="20" rx="3.5" className="fill-amber-700 dark:fill-amber-500" />
              <circle cx="175" cy="162" r="16" className="fill-emerald-500 dark:fill-emerald-400" opacity="0.6" />
              <circle cx="170" cy="156" r="10" className="fill-emerald-600 dark:fill-emerald-300" opacity="0.5" />
            </g>
            <rect x="120" y="240" width="18" height="5" rx="2.5" className="fill-green-500" />
            <rect x="138" y="240" width="18" height="5" rx="2.5" className="fill-yellow-400" />
            <rect x="156" y="240" width="18" height="5" rx="2.5" className="fill-red-500" />
            <text x="110" y="218" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300" fontSize="13" fontWeight="800" fontFamily="system-ui">Student Housing</text>
            <text x="110" y="233" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400" fontSize="10" fontWeight="600" fontFamily="system-ui">{"& Relocation"}</text>
          </svg>
        </div>

        <div className="mx-auto max-w-3xl space-y-5 px-4 sm:space-y-6">
          {user && (
            <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
              Welcome back, {user.name}
            </p>
          )}

          <div className="mx-auto w-28 sm:w-36">
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full drop-shadow-lg" aria-hidden="true">
              <circle cx="100" cy="100" r="80" className="fill-emerald-50 dark:fill-emerald-950/30" />
              <circle cx="100" cy="100" r="55" className="stroke-emerald-300 dark:stroke-emerald-700" strokeWidth="2" fill="none" />
              <ellipse cx="100" cy="100" rx="55" ry="22" className="stroke-emerald-200 dark:stroke-emerald-800" strokeWidth="1.5" fill="none" />
              <ellipse cx="100" cy="100" rx="22" ry="55" className="stroke-emerald-200 dark:stroke-emerald-800" strokeWidth="1.5" fill="none" />
              <circle cx="70" cy="80" r="6" className="fill-emerald-500/20" />
              <circle cx="130" cy="75" r="4" className="fill-emerald-500/30" />
              <circle cx="115" cy="125" r="5" className="fill-emerald-500/20" />
              <path d="M65 130L135 70" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="3" strokeLinecap="round" />
              <path d="M125 67L138 70L135 83" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Your Trusted Gateway for{" "}
            <span className="text-gradient">Global Payments</span>
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
            Many important global services require foreign currency payments that
            are difficult to access locally. We help Ethiopian students, families,
            professionals, and businesses complete these payments smoothly and safely.
          </p>
          <div className="flex flex-col items-center gap-3 pt-2 sm:flex-row sm:justify-center">
            {!user ? (
              <>
                <Link href="/signup" className="btn-glow w-full rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-700 sm:w-auto">
                  Create Account <ArrowRight size={14} className="ml-1 inline" />
                </Link>
                <Link href="/login" className="w-full rounded-full border border-zinc-300 px-7 py-3.5 text-sm font-semibold transition hover:bg-zinc-50 active:scale-[0.98] sm:w-auto dark:border-zinc-700 dark:hover:bg-zinc-900">
                  Log In
                </Link>
              </>
            ) : (
              <Link href="/booking" className="btn-glow w-full rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-700 sm:w-auto">
                Browse Services <ArrowRight size={14} className="ml-1 inline" />
              </Link>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-4 text-sm text-zinc-500">
            <a href="https://wa.me/34623294239" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 py-1 transition hover:text-emerald-600"><MessageCircle size={14} /> WhatsApp</a>
            <a href="https://t.me/+34623294239" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 py-1 transition hover:text-emerald-600"><Send size={14} /> Telegram</a>
            <a href="https://mail.google.com/mail/?fs=1&to=globalpass1252@gmail.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 py-1 transition hover:text-emerald-600"><Mail size={14} /> Email</a>
          </div>
        </div>
      </section>

      {/* Secondary illustrations between hero and How It Works — xl+ only */}
      <div className="relative -mt-44 mx-auto hidden max-w-6xl xl:block sm:-mt-48" aria-hidden="true">
        <div className="flex items-start justify-between px-4">
          {/* Left — Amazon / Online Shopping */}
          <div className="w-52 2xl:w-60">
            <svg viewBox="0 0 220 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full drop-shadow-md">
              <rect x="30" y="10" width="160" height="120" rx="10" className="fill-white dark:fill-zinc-700" />
              <rect x="30" y="10" width="160" height="120" rx="10" className="stroke-orange-500 dark:stroke-orange-400" strokeWidth="2.5" fill="none" />
              <rect x="40" y="20" width="60" height="50" rx="6" className="fill-orange-100 dark:fill-orange-900/30" />
              <rect x="45" y="28" width="50" height="34" rx="4" className="fill-orange-300 dark:fill-orange-600/50" />
              <rect x="52" y="36" width="36" height="6" rx="3" className="fill-white/70" />
              <rect x="52" y="46" width="24" height="4" rx="2" className="fill-white/50" />
              <rect x="110" y="24" width="70" height="5" rx="2.5" className="fill-zinc-800 dark:fill-zinc-200" />
              <rect x="110" y="34" width="50" height="4" rx="2" className="fill-zinc-400 dark:fill-zinc-500" />
              <rect x="110" y="42" width="60" height="4" rx="2" className="fill-zinc-400 dark:fill-zinc-500" />
              <text x="110" y="62" className="fill-orange-600 dark:fill-orange-400" fontSize="14" fontWeight="800" fontFamily="system-ui">$49.99</text>
              <rect x="110" y="70" width="60" height="14" rx="7" className="fill-amber-400" />
              <text x="140" y="80" textAnchor="middle" className="fill-zinc-900" fontSize="7" fontWeight="700" fontFamily="system-ui">Add to Cart</text>
              <rect x="40" y="88" width="140" height="1" className="fill-zinc-200 dark:fill-zinc-600" />
              <rect x="40" y="96" width="30" height="24" rx="4" className="fill-sky-100 dark:fill-sky-900/30" />
              <rect x="40" y="96" width="30" height="24" rx="4" className="stroke-sky-400 dark:stroke-sky-500" strokeWidth="1.5" fill="none" />
              <rect x="78" y="96" width="30" height="24" rx="4" className="fill-emerald-100 dark:fill-emerald-900/30" />
              <rect x="78" y="96" width="30" height="24" rx="4" className="stroke-emerald-400 dark:stroke-emerald-500" strokeWidth="1.5" fill="none" />
              <rect x="116" y="96" width="30" height="24" rx="4" className="fill-violet-100 dark:fill-violet-900/30" />
              <rect x="116" y="96" width="30" height="24" rx="4" className="stroke-violet-400 dark:stroke-violet-500" strokeWidth="1.5" fill="none" />
              <rect x="154" y="96" width="30" height="24" rx="4" className="fill-amber-100 dark:fill-amber-900/30" />
              <rect x="154" y="96" width="30" height="24" rx="4" className="stroke-amber-400 dark:stroke-amber-500" strokeWidth="1.5" fill="none" />
              <circle cx="40" cy="150" r="14" className="fill-orange-500" />
              <path d="M34 150h12M40 144v12" className="stroke-white" strokeWidth="2.5" strokeLinecap="round" />
              <text x="62" y="148" className="fill-zinc-700 dark:fill-zinc-300" fontSize="10" fontWeight="700" fontFamily="system-ui">Shop globally</text>
              <text x="62" y="160" className="fill-zinc-400" fontSize="8" fontWeight="500" fontFamily="system-ui">Amazon, AliExpress, eBay</text>
              <rect x="30" y="178" width="18" height="4" rx="2" className="fill-green-500" />
              <rect x="48" y="178" width="18" height="4" rx="2" className="fill-yellow-400" />
              <rect x="66" y="178" width="18" height="4" rx="2" className="fill-red-500" />
              <text x="110" y="190" textAnchor="middle" className="fill-orange-700 dark:fill-orange-300" fontSize="12" fontWeight="800" fontFamily="system-ui">Online Shopping</text>
            </svg>
          </div>

          {/* Right — Certification & Training */}
          <div className="w-52 2xl:w-60">
            <svg viewBox="0 0 220 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full drop-shadow-md">
              <rect x="35" y="10" width="150" height="110" rx="10" className="fill-white dark:fill-zinc-700" />
              <rect x="35" y="10" width="150" height="110" rx="10" className="stroke-violet-500 dark:stroke-violet-400" strokeWidth="2.5" fill="none" />
              <rect x="45" y="20" width="130" height="14" rx="4" className="fill-violet-100 dark:fill-violet-900/30" />
              <rect x="52" y="24" width="60" height="6" rx="3" className="fill-violet-500" />
              <rect x="45" y="42" width="60" height="8" rx="4" className="fill-zinc-200 dark:fill-zinc-600" />
              <rect x="45" y="54" width="60" height="8" rx="4" className="fill-zinc-200 dark:fill-zinc-600" />
              <rect x="45" y="66" width="60" height="8" rx="4" className="fill-emerald-200 dark:fill-emerald-800/40" />
              <path d="M48 70l3 3 6-6" className="stroke-emerald-600" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <rect x="45" y="82" width="80" height="14" rx="7" className="fill-emerald-500" />
              <text x="85" y="92" textAnchor="middle" className="fill-white" fontSize="8" fontWeight="700" fontFamily="system-ui">Get Certified</text>
              <rect x="115" y="38" width="60" height="70" rx="6" className="fill-amber-50 dark:fill-amber-900/20" />
              <rect x="115" y="38" width="60" height="70" rx="6" className="stroke-amber-400 dark:stroke-amber-500" strokeWidth="1.5" fill="none" />
              <circle cx="145" cy="58" r="12" className="fill-amber-400" />
              <path d="M145 50l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z" className="fill-white" />
              <rect x="125" y="78" width="40" height="4" rx="2" className="fill-zinc-400 dark:fill-zinc-500" />
              <rect x="130" y="86" width="30" height="4" rx="2" className="fill-zinc-400 dark:fill-zinc-500" />
              <rect x="128" y="96" width="34" height="6" rx="3" className="fill-violet-400/30" />
              <text x="145" y="101" textAnchor="middle" className="fill-violet-600 dark:fill-violet-400" fontSize="5" fontWeight="700" fontFamily="system-ui">CERTIFIED</text>
              <g>
                <circle cx="50" cy="140" r="14" className="fill-violet-500" />
                <rect x="44" y="134" width="12" height="8" rx="1" className="fill-white" />
                <path d="M47 142l3 4 3-4" className="fill-white" />
              </g>
              <text x="72" y="138" className="fill-zinc-700 dark:fill-zinc-300" fontSize="10" fontWeight="700" fontFamily="system-ui">Level up your career</text>
              <text x="72" y="150" className="fill-zinc-400" fontSize="8" fontWeight="500" fontFamily="system-ui">AWS, Google, PMP, IELTS</text>
              <rect x="120" y="178" width="18" height="4" rx="2" className="fill-green-500" />
              <rect x="138" y="178" width="18" height="4" rx="2" className="fill-yellow-400" />
              <rect x="156" y="178" width="18" height="4" rx="2" className="fill-red-500" />
              <text x="110" y="190" textAnchor="middle" className="fill-violet-700 dark:fill-violet-300" fontSize="12" fontWeight="800" fontFamily="system-ui">Certification</text>
            </svg>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <section className="space-y-8 sm:space-y-10">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 sm:text-sm dark:text-emerald-400">Simple Process</p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">How It Works</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-500 sm:text-base">Four simple steps to complete any international payment.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} className="card-hover relative rounded-2xl border border-zinc-200 p-5 text-center dark:border-zinc-800">
              <div className="absolute -top-3 left-4 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">{i + 1}</div>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400">{s.icon}</div>
              <h3 className="mt-3 text-sm font-semibold">{s.title}</h3>
              <p className="mt-1 text-xs text-zinc-500">{s.desc}</p>
            </div>
          ))}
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
          {services.map((s, i) => (
            <div key={s.title} className="card-hover stagger-item group rounded-2xl border border-zinc-200 p-5 sm:p-6 dark:border-zinc-800" style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 transition group-hover:bg-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-400 dark:group-hover:bg-emerald-950/50">{s.icon}</div>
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
            <div key={w.text} className="card-hover flex items-center gap-3 rounded-xl bg-white p-3.5 shadow-sm sm:p-4 dark:bg-zinc-800">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400">{w.icon}</span>
              <span className="text-sm font-medium">{w.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Social Proof / Testimonials */}
      <section className="space-y-8 sm:space-y-10">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 sm:text-sm dark:text-emerald-400">Trusted by Ethiopians</p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">What Our Users Say</h2>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-center text-sm text-zinc-500 sm:gap-10">
          <div>
            <AnimatedCounter target={500} suffix="+" />
            <p className="mt-1">Payments processed</p>
          </div>
          <div className="hidden h-10 w-px bg-zinc-200 sm:block dark:bg-zinc-700" />
          <div>
            <AnimatedCounter target={200} suffix="+" />
            <p className="mt-1">Happy users</p>
          </div>
          <div className="hidden h-10 w-px bg-zinc-200 sm:block dark:bg-zinc-700" />
          <div>
            <AnimatedCounter target={38} />
            <p className="mt-1">Services available</p>
          </div>
          <div className="hidden h-10 w-px bg-zinc-200 sm:block dark:bg-zinc-700" />
          <div>
            <div className="text-3xl font-bold text-gradient sm:text-4xl">&lt;24h</div>
            <p className="mt-1">Average response</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="card-hover rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className={i < t.stars ? "fill-amber-400 text-amber-400" : "text-zinc-200 dark:text-zinc-700"} />
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">&ldquo;{t.text}&rdquo;</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-xs text-zinc-400">{t.role}</p>
                </div>
              </div>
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
      <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-700 px-4 py-10 text-center text-white sm:rounded-3xl sm:px-6 sm:py-16 dark:from-emerald-700 dark:to-emerald-800">
        <h2 className="text-2xl font-bold sm:text-3xl">Ready to Get Started?</h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-emerald-100 sm:text-base">
          Join thousands of Ethiopians who trust Global Pass for their international payment needs.
        </p>
        <div className="mt-6 flex flex-col items-center gap-3 sm:mt-8 sm:flex-row sm:justify-center">
          {!user ? (
            <>
              <Link href="/signup" className="w-full rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-emerald-700 shadow-lg transition hover:bg-emerald-50 hover:shadow-xl active:scale-[0.98] sm:w-auto">
                Create Free Account <ArrowRight size={14} className="ml-1 inline" />
              </Link>
              <Link href="/login" className="w-full rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold transition hover:bg-white/10 active:scale-[0.98] sm:w-auto">
                Log In
              </Link>
            </>
          ) : (
            <>
              <Link href="/booking" className="w-full rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-emerald-700 shadow-lg transition hover:bg-emerald-50 hover:shadow-xl active:scale-[0.98] sm:w-auto">
                Browse Services <ArrowRight size={14} className="ml-1 inline" />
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
