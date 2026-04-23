import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Upload Payment",
  description: "Upload your payment proof to complete your booking.",
};

export default function PaymentsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
