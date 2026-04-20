"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";

type Tab = "profile" | "bookings" | "password";

const tabs: { key: Tab; label: string; icon: string }[] = [
  { key: "profile", label: "My Profile", icon: "👤" },
  { key: "bookings", label: "My Bookings", icon: "📋" },
  { key: "password", label: "Change Password", icon: "🔑" },
];

export default function ProfilePage() {
  const { user, setUser, logout } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("profile");
  const [editForm, setEditForm] = useState({ name: user?.name || "", email: user?.email || "" });
  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "" });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  if (!user) { router.push("/login"); return null; }

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    try {
      const res = await api.users.update(user.id, editForm);
      setUser(res.data);
      setMsg("✅ Profile updated successfully!");
    } catch { setMsg("⚠️ Update failed. Please try again."); }
    finally { setLoading(false); }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    try {
      await api.users.changePassword(user.id, pwForm);
      setMsg("✅ Password changed successfully!");
      setPwForm({ currentPassword: "", newPassword: "" });
    } catch { setMsg("⚠️ Password change failed. Make sure your current password is correct."); }
    finally { setLoading(false); }
  };

  return (
    <div className="relative mx-auto max-w-2xl space-y-6">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-slate-100 via-gray-50 to-stone-100 dark:from-slate-950/30 dark:via-black dark:to-stone-950/30" />
      <div>
        <h1 className="text-2xl font-bold">👤 My Account</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Manage your profile, view bookings, or change your password.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900">
        {tabs.map((t) => (
          <button key={t.key} onClick={() => { setTab(t.key); setMsg(""); }}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-2.5 text-sm font-medium transition ${tab === t.key ? "bg-white shadow dark:bg-zinc-800" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"}`}>
            <span>{t.icon}</span> {t.label}
          </button>
        ))}
      </div>

      {msg && (
        <p className={`rounded-lg p-3 text-sm ${msg.startsWith("✅") ? "bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400" : "bg-red-50 text-red-600 dark:bg-red-900/20"}`}>
          {msg}
        </p>
      )}

      {/* Profile tab */}
      {tab === "profile" && (
        <form onSubmit={handleUpdateProfile} className="space-y-4">
          <div className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
            <p className="text-sm text-zinc-500">
              Account type: <span className="font-medium text-zinc-900 dark:text-white">{user.role}</span> · Member since: <span className="font-medium text-zinc-900 dark:text-white">{new Date(user.createdAt).toLocaleDateString()}</span>
            </p>
          </div>
          <div>
            <label htmlFor="profile-name" className="mb-1 block text-sm font-medium">Full Name</label>
            <input id="profile-name" type="text" required value={editForm.name}
              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900" />
          </div>
          <div>
            <label htmlFor="profile-email" className="mb-1 block text-sm font-medium">Email Address</label>
            <input id="profile-email" type="email" required value={editForm.email}
              onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
              className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900" />
          </div>
          <button disabled={loading}
            className="rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50">
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </form>
      )}

      {/* Bookings tab */}
      {tab === "bookings" && (
        <div className="space-y-3">
          <p className="text-sm text-zinc-500">Your past and upcoming bookings will appear here.</p>
          <div className="rounded-xl border border-dashed border-zinc-300 p-10 text-center dark:border-zinc-700">
            <p className="text-3xl">📋</p>
            <p className="mt-2 font-medium">No bookings yet</p>
            <p className="mt-1 text-sm text-zinc-500">Once you book a service, it will show up here.</p>
            <a href="/booking" className="mt-3 inline-block text-sm font-medium text-emerald-600 hover:underline">
              Browse services →
            </a>
          </div>
        </div>
      )}

      {/* Password tab */}
      {tab === "password" && (
        <form onSubmit={handleChangePassword} className="space-y-4">
          <p className="text-sm text-zinc-500">Enter your current password and choose a new one.</p>
          <div>
            <label htmlFor="current-pw" className="mb-1 block text-sm font-medium">Current Password</label>
            <input id="current-pw" type="password" required value={pwForm.currentPassword}
              onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
              className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900" />
          </div>
          <div>
            <label htmlFor="new-pw" className="mb-1 block text-sm font-medium">New Password</label>
            <div className="relative">
              <input id="new-pw" type={showPw ? "text" : "password"} required minLength={8} value={pwForm.newPassword}
                placeholder="At least 8 characters"
                onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
                className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 pr-16 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900" />
              <button type="button" onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-zinc-600">
                {showPw ? "Hide" : "Show"}
              </button>
            </div>
            <p className="mt-1 text-xs text-zinc-400">Must be at least 8 characters long</p>
          </div>
          <button disabled={loading}
            className="rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50">
            {loading ? "Changing..." : "Change Password"}
          </button>
        </form>
      )}

      <div className="border-t border-zinc-200 pt-4 dark:border-zinc-800">
        <button onClick={logout} className="flex items-center gap-1.5 text-sm text-red-600 hover:underline">
          🚪 Log out of my account
        </button>
      </div>
    </div>
  );
}
