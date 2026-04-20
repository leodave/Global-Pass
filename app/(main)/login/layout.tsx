import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log In",
  description: "Log in to your Global Pass account to manage bookings and payments.",
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
