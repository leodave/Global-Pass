import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin — Payments",
  description: "Review and manage payment submissions.",
};

export default function AdminPaymentsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
