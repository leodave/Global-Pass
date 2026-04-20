"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";

type Tab = "profile" | "bookings" | "password";

export default function ProfilePage() {
  const { user, setUser, logout } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("profile");
  const [editForm, setEditForm] = useState({ name: user?.name || "", email: user?.email || "" });
  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "" });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  if (!user) { router.push("/login"); return null; }

  const tabs: { key: Tab; label: string }[] = [
    { key: "profile", label: "My Profile" },
    { key: "bookings", label: "My Bookings" },
    { key: "password", label: "Change Password" },
  ];

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    try {
      const res = await api.users.update(user.id, editForm);
      setUser(res.data);
      setMsg("Profile updated!");
    } catch { setMsg("Update failed"); }
    finally { setLoading(false); }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    try {
      await api.users.changePassword(user.id, pwForm);
      setMsg("Password changed!");
      setPwForm({ currentPassword: "", newPassword: "" });
    } catch { setMsg("Password change failed"); }
    finally { setLoading(false); }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Profile</h1>

      {/* Tabs */}
      <div className="flex gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900">
        {tabs.map((t) => (
          <button key={t.key} onClick={() => { setTab(t.key); setMsg(""); }}
            className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition ${tab === t.key ? "bg-white shadow dark:bg-zinc-800" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"}`}>
            {t.label}
          </button>
        ))}
      </div>

      {msg && <p className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">{msg}</p>}

      {/* Profile tab */}
      {tab === "profile" && (
        <form onSubmit={handleUpdateProfile} className="space-y-4">
          <div className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
            <p className="text-sm text-zinc-500">Role: {user.role} · Joined: {new Date(user.createdAt).toLocaleDateString()}</p>
          </div>
          <input type="text" placeholder="Name" required value={editForm.name}
            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
            className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900" />
          <input type="email" placeholder="Email" required value={editForm.email}
            onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
            className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900" />
          <button disabled={loading}
            className="rounded-lg bg-zinc-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50 dark:bg-white dark:text-black">
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </form>
      )}

      {/* Bookings tab */}
      {tab === "bookings" && (
        <div className="space-y-3">
          <p className="text-sm text-zinc-500">Your booking history will appear here once the booking API is integrated.</p>
          {/* Placeholder — replace with real bookings API */}
          <div className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-zinc-400 dark:border-zinc-700">
            No bookings yet. <a href="/booking" className="font-medium text-zinc-900 dark:text-white">Browse passes</a>
          </div>
        </div>
      )}

      {/* Password tab */}
      {tab === "password" && (
        <form onSubmit={handleChangePassword} className="space-y-4">
          <input type="password" placeholder="Current Password" required value={pwForm.currentPassword}
            onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
            className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900" />
          <input type="password" placeholder="New Password (min 8 chars)" required minLength={8} value={pwForm.newPassword}
            onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
            className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900" />
          <button disabled={loading}
            className="rounded-lg bg-zinc-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50 dark:bg-white dark:text-black">
            {loading ? "Changing..." : "Change Password"}
          </button>
        </form>
      )}

      <button onClick={logout} className="text-sm text-red-600 hover:underline">Log out</button>
    </div>
  );
}
