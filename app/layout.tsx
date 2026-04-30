import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { ToastProvider } from "@/components/Toast";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "Global Pass — Your Trusted Gateway for Global Payments",
    template: "%s | Global Pass",
  },
  description:
    "Global Pass helps Ethiopian students, families, professionals, and businesses complete international payments smoothly and safely.",
  keywords: ["global payments", "international payments", "Ethiopia", "tuition payments", "digital subscriptions"],
  authors: [{ name: "Global Pass" }],
  creator: "Global Pass",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Global Pass",
    title: "Global Pass — Your Trusted Gateway for Global Payments",
    description:
      "Global Pass helps Ethiopian students, families, professionals, and businesses complete international payments smoothly and safely.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Global Pass — Your Trusted Gateway for Global Payments",
      },
    ],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  twitter: {
    card: "summary_large_image",
    title: "Global Pass — Your Trusted Gateway for Global Payments",
    description:
      "Global Pass helps Ethiopian students, families, professionals, and businesses complete international payments smoothly and safely.",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Global Pass",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased bg-white dark:bg-black`}>
      <body suppressHydrationWarning className="min-h-full flex flex-col bg-transparent text-zinc-900 dark:text-zinc-100">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-white">
          Skip to main content
        </a>
        <AuthProvider><ThemeProvider><ToastProvider>{children}</ToastProvider></ThemeProvider></AuthProvider>
      </body>
    </html>
  );
}
