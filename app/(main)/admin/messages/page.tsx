"use client";

import { MessageCircle } from "lucide-react";

export default function AdminMessagesPage() {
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
