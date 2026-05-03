"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AuthGuard from "@/components/AuthGuard";

function PaymentsRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/booking");
  }, [router]);

  return (
    <div className="flex flex-1 items-center justify-center py-24">
      <p className="text-sm text-zinc-500">Redirecting to booking...</p>
    </div>
  );
}

export default function PaymentsPage() {
  return (
    <AuthGuard>
      <PaymentsRedirect />
    </AuthGuard>
  );
}
