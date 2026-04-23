import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Account",
  description: "Manage your profile, view bookings, and change your password.",
};

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return children;
}
