"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ScrollProgress from "@/components/ScrollProgress";
import { useAuth } from "@/lib/auth-context";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className="page-transition mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:py-8">{children}</main>
      <Footer isLoggedIn={!!user} />
      <FloatingWhatsApp />
    </>
  );
}
