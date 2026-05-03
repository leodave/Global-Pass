"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import AdminGuard from "@/components/AdminGuard";
import { ClipboardList, ShieldCheck, Users, MessageCircle, LayoutDashboard } from "lucide-react";

const adminNav = [
  { href: "/admin/dashboard", label: "Dashboard", icon: <LayoutDashboard size={16} /> },
  { href: "/admin/bookings", label: "Bookings", icon: <ClipboardList size={16} /> },
  { href: "/admin/payments", label: "Payments", icon: <ShieldCheck size={16} /> },
  { href: "/admin/users", label: "Users", icon: <Users size={16} /> },
  { href: "/admin/messages", label: "Messages", icon: <MessageCircle size={16} /> },
];

function AdminLayoutInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:gap-6">
      {/* Sidebar — horizontal on mobile, vertical on desktop */}
      <nav className="shrink-0 lg:w-48">
        <div className="flex gap-1 overflow-x-auto rounded-lg bg-zinc-100 p-1 lg:flex-col lg:overflow-visible dark:bg-zinc-900">
          {adminNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex shrink-0 items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium transition ${
                pathname === item.href
                  ? "bg-white text-emerald-600 shadow dark:bg-zinc-800 dark:text-emerald-400"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
              }`}
            >
              {item.icon}
              <span className="hidden sm:inline">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Content */}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminGuard>
      <AdminLayoutInner>{children}</AdminLayoutInner>
    </AdminGuard>
  );
}
