"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";
import { sanitizeInput, isValidEmail, isValidPassword } from "@/lib/types";
import AuthGuard from "@/components/AuthGuard";
import { useToast } from "@/components/Toast";
import { User as UserIcon, KeyRound, LogOut, Shield, Calendar, ClipboardList, LayoutGrid, Headphones } from "lucide-react";
import Link from "next/link";

type Tab = "profile" | "password";

const tabs: { key: Tab; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  { key: "profile", label: "My Profile", shortLabel: "Profile", icon: <UserIcon size={14} /> },
  { key: "password", label: "Change Password", shortLabel: "Password", icon: <KeyRound size={14} /> },
];

function ProfileContent() {
  const { user, setUser, logout } = useAuth();
  const [tab, setTab] = useState<Tab>("profile");
  const [editForm, setEditForm] = useState({ name: user?.name || "", email: user?.email || "" });
  const [pwForm, setPwForm] = useState({ oldPassword: "", newPassword: "" });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const { toast } = useToast();

  if (!user) return null;

  const handleDeleteAccount = async () => {
    if (!confirm("Are you sure you want to delete your account? All your data will be permanently removed. This cannot be undone.")) return;
    setDeleting(true);
    try {
      await api.users.deleteAccount(user.id);
      logout();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Failed to delete account.");
      setDeleting(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = sanitizeInput(editForm.name);
    if (name.length < 2) { setMsg("⚠️ Name must be at least 2 characters."); return; }
    if (!isValidEmail(editForm.email)) { setMsg("⚠️ Please enter a valid email."); return; }

    setLoading(true);
    setMsg("");
    try {
      const res = await api.users.update(user.id, { name, email: editForm.email.trim() });
      setUser(res.data);
      toast("Profile updated successfully!", "success");
    } catch (err) {
      setMsg(`${err instanceof Error ? err.message : "Update failed. Please try again."}`);
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const pw = isValidPassword(pwForm.newPassword);
    if (!pw.valid) { setMsg(pw.message); return; }

    setLoading(true);
    setMsg("");
    try {
      await api.users.changePassword(user.id, pwForm);
      toast("Password changed successfully!", "success");
      setPwForm({ oldPassword: "", newPassword: "" });
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Password change failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative mx-auto max-w-4xl space-y-5 sm:space-y-6">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-slate-100 via-gray-50 to-stone-100 dark:from-slate-950/30 dark:via-black dark:to-stone-950/30" />

      <div className="grid gap-10 lg:grid-cols-[1fr_240px]">
      <div className="space-y-5 sm:space-y-6">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xl font-bold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="text-xl font-bold sm:text-2xl">My Account</h1>
          <p className="mt-0.5 text-sm text-zinc-500">
            Manage your profile or change your password.
          </p>
        </div>
      </div>

      <div className="flex gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => { setTab(t.key); setMsg(""); }}
            role="tab"
            aria-selected={tab === t.key}
            aria-controls={`panel-${t.key}`}
            className={`flex flex-1 items-center justify-center gap-1 rounded-md px-2 py-2.5 text-xs font-medium transition sm:gap-1.5 sm:px-3 sm:text-sm ${tab === t.key ? "bg-white shadow dark:bg-zinc-800" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"}`}
          >
            <span aria-hidden="true">{t.icon}</span>
            <span className="hidden sm:inline">{t.label}</span>
            <span className="sm:hidden">{t.shortLabel}</span>
          </button>
        ))}
      </div>

      {msg && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/20">
          {msg}
        </p>
      )}

      {tab === "profile" && (
        <form onSubmit={handleUpdateProfile} className="space-y-4" id="panel-profile" role="tabpanel">
          <div className="rounded-xl border border-zinc-200 p-4 sm:p-5 dark:border-zinc-800">
            <div className="flex items-center gap-4 text-xs text-zinc-500 sm:text-sm">
              <span className="flex items-center gap-1.5"><Shield size={14} className="text-emerald-500" /> {user.role}</span>
              <span className="h-4 w-px bg-zinc-200 dark:bg-zinc-700" />
              <span className="flex items-center gap-1.5"><Calendar size={14} className="text-emerald-500" /> Since {new Date(user.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
          <div>
            <label htmlFor="profile-name" className="mb-1 block text-sm font-medium">Full Name</label>
            <input id="profile-name" type="text" required autoComplete="name" value={editForm.name}
              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:py-2.5 dark:border-zinc-700 dark:bg-zinc-900" />
          </div>
          <div>
            <label htmlFor="profile-email" className="mb-1 block text-sm font-medium">Email Address</label>
            <input id="profile-email" type="email" required autoComplete="email" value={editForm.email}
              onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
              className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:py-2.5 dark:border-zinc-700 dark:bg-zinc-900" />
          </div>
          <button disabled={loading}
            className="w-full rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50 sm:w-auto sm:py-2.5">
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </form>
      )}

      {tab === "password" && (
        <form onSubmit={handleChangePassword} className="space-y-4" id="panel-password" role="tabpanel">
          <div className="flex items-center gap-3 rounded-lg bg-amber-50 p-3 text-xs dark:bg-amber-950/20">
            <KeyRound size={16} className="shrink-0 text-amber-500" />
            <p className="text-zinc-600 dark:text-zinc-400">Enter your current password and choose a new one. Password must be at least 8 characters with uppercase, lowercase, and a number.</p>
          </div>
          <div>
            <label htmlFor="current-pw" className="mb-1 block text-sm font-medium">Current Password</label>
            <input id="current-pw" type="password" required autoComplete="current-password" value={pwForm.oldPassword}
              onChange={(e) => setPwForm({ ...pwForm, oldPassword: e.target.value })}
              className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:py-2.5 dark:border-zinc-700 dark:bg-zinc-900" />
          </div>
          <div>
            <label htmlFor="new-pw" className="mb-1 block text-sm font-medium">New Password</label>
            <div className="relative">
              <input id="new-pw" type={showPw ? "text" : "password"} required autoComplete="new-password" minLength={8} value={pwForm.newPassword}
                placeholder="At least 8 characters"
                onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 pr-16 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:py-2.5 dark:border-zinc-700 dark:bg-zinc-900" />
              <button type="button" onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-zinc-600"
                aria-label={showPw ? "Hide password" : "Show password"}>
                {showPw ? "Hide" : "Show"}
              </button>
            </div>
            <p className="mt-1 text-xs text-zinc-400">Must include uppercase, lowercase, and a number</p>
          </div>
          <button disabled={loading}
            className="w-full rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50 sm:w-auto sm:py-2.5">
            {loading ? "Changing..." : "Change Password"}
          </button>
        </form>
      )}

      <div className="border-t border-zinc-200 pt-4 dark:border-zinc-800">
        <button onClick={logout} className="flex items-center gap-1.5 py-2 text-sm text-red-600 hover:underline">
          <LogOut size={16} /> Log out of my account
        </button>
        <button onClick={handleDeleteAccount} disabled={deleting}
          className="mt-1 flex items-center gap-1.5 py-2 text-sm text-zinc-400 hover:text-red-600 hover:underline disabled:opacity-50">
          {deleting ? "Deleting..." : "Delete my account permanently"}
        </button>
      </div>
      </div>

      {/* Side panel — account tips */}
      <div className="hidden space-y-4 lg:block" aria-hidden="true">
        <div className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
          <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-3 w-36">
            <circle cx="90" cy="50" r="35" className="fill-emerald-50 dark:fill-emerald-950/20" />
            <circle cx="90" cy="50" r="24" className="fill-emerald-400 dark:fill-emerald-500" />
            <circle cx="90" cy="50" r="24" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" fill="none" />
            <text x="90" y="56" textAnchor="middle" className="fill-white" fontSize="20" fontWeight="800" fontFamily="system-ui">{user.name.charAt(0).toUpperCase()}</text>
            <rect x="30" y="95" width="120" height="8" rx="4" className="fill-zinc-200 dark:fill-zinc-700" />
            <rect x="50" y="110" width="80" height="6" rx="3" className="fill-zinc-200 dark:fill-zinc-700" />
            <rect x="60" y="122" width="60" height="6" rx="3" className="fill-emerald-200 dark:fill-emerald-800/40" />
          </svg>
          <p className="text-center text-xs font-medium text-zinc-500">Account Tips</p>
        </div>
        {[
          { icon: <Shield size={14} className="text-emerald-500" />, text: "Keep your email up to date for booking confirmations" },
          { icon: <KeyRound size={14} className="text-amber-500" />, text: "Use a strong password with 8+ characters" },
          { icon: <Calendar size={14} className="text-sky-500" />, text: "Check My Bookings to track payment status" },
        ].map((tip, i) => (
          <div key={i} className="flex items-start gap-2.5 rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
            <span className="mt-0.5 shrink-0">{tip.icon}</span>
            <p className="text-xs text-zinc-500">{tip.text}</p>
          </div>
        ))}
        <div className="border-t border-zinc-200 pt-3 dark:border-zinc-800">
          <p className="mb-2 text-xs font-medium text-zinc-500">Quick Links</p>
          <div className="space-y-1.5">
            <Link href="/my-bookings" className="flex items-center gap-2 rounded-md p-2 text-xs transition hover:bg-zinc-100 dark:hover:bg-zinc-800">
              <ClipboardList size={13} className="text-indigo-500" /> My Bookings
            </Link>
            <Link href="/booking" className="flex items-center gap-2 rounded-md p-2 text-xs transition hover:bg-zinc-100 dark:hover:bg-zinc-800">
              <LayoutGrid size={13} className="text-emerald-500" /> Browse Services
            </Link>
            <Link href="/support" className="flex items-center gap-2 rounded-md p-2 text-xs transition hover:bg-zinc-100 dark:hover:bg-zinc-800">
              <Headphones size={13} className="text-amber-500" /> Get Help
            </Link>
          </div>
        </div>
      </div>

      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <AuthGuard>
      <ProfileContent />
    </AuthGuard>
  );
}
