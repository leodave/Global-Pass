"use client";

import { useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { MessageCircle } from "lucide-react";

export default function AdminMessagesPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "ADMIN")) router.push("/home");
  }, [user, isLoading, router]);

  if (isLoading || !user || user.role !== "ADMIN") {
    return <div className="flex justify-center py-24"><div className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-300 border-t-emerald-600" /></div>;
  }

  return (
    <div className="space-y-5">
      <h1 className="flex items-center gap-2 text-xl font-bold sm:text-2xl">
        <MessageCircle size={22} /> Contact Messages
      </h1>
      <div className="rounded-xl border border-dashed border-zinc-300 p-8 text-center dark:border-zinc-700">
        <p className="font-medium">Coming soon</p>
        <p className="mt-1 text-sm text-zinc-500">Contact messages feature is under development.</p>
      </div>
    </div>
  );
}
