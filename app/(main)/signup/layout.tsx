import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create a free Global Pass account to access international payment services.",
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
