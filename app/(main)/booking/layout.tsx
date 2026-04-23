import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "Browse and book international payment services — tuition, subscriptions, medical, and more.",
};

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
