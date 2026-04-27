import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Bookings",
  description: "View your payment submissions and booking status.",
};

export default function MyBookingsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
