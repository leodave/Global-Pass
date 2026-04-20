import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Help & FAQ",
  description: "Find answers to common questions about Global Pass services, payments, and bookings.",
};

export default function SupportLayout({ children }: { children: React.ReactNode }) {
  return children;
}
