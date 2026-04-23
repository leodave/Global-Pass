import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description: "Global Pass — your trusted gateway for international payments from Ethiopia.",
};

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
