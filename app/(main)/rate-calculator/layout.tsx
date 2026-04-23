import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rate Calculator",
  description: "Live parallel market exchange rates — USD, EUR, GBP, SAR to Ethiopian Birr.",
};

export default function RateCalculatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
