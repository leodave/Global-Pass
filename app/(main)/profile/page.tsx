"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";
import { sanitizeInput, isValidEmail, isValidPassword, Payment } from "@/lib/types";
import AuthGuard from "@/components/AuthGuard";
import { useToast } from "@/components/Toast";
import { PaymentCardSkeleton } from "@/components/Skeleton";
import { User as UserIcon, ClipboardList, KeyRound, LogOut } from "lucide-react";

type Tab = "profile" | "bookings" | "password";

const tabs: { key: Tab; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  { key: "profile", label: "My Profile", shortLabel: "Profile", icon: <UserIcon size={14} /> },
  { key: "bookings", label: "My Bookings", shortLabel: "Bookings", icon: <ClipboardList size={14} /> },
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
  const [bookings, setBookings] = useState<Payment[]>([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (user && tab === "bookings") {
      setBookingsLoading(true);
      api.payments.getMy(user.id)
        .then((res) => setBookings(res.data))
        .catch(() => setMsg("⚠️ Failed to load bookings."))
        .finally(() => setBookingsLoading(false));
    }
  }, [user, tab]);

  if (!user) return null;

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
    <div className="relative mx-auto max-w-2xl space-y-5 sm:space-y-6">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-slate-100 via-gray-50 to-stone-100 dark:from-slate-950/30 dark:via-black dark:to-stone-950/30" />
      <div>
        <h1 className="text-xl font-bold sm:text-2xl">My Account</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Manage your profile, view bookings, or change your password.
        </p>
      </div>

      {/* Tabs - short labels on mobile */}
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
            <p className="text-xs text-zinc-500 sm:text-sm">
              Account type: <span className="font-medium text-zinc-900 dark:text-white">{user.role}</span> · Since: <span className="font-medium text-zinc-900 dark:text-white">{new Date(user.createdAt).toLocaleDateString()}</span>
            </p>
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

      {tab === "bookings" && (
        <div className="space-y-3" id="panel-bookings" role="tabpanel">
          {bookingsLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => <PaymentCardSkeleton key={i} />)}
            </div>
          ) : bookings.length === 0 ? (
            <div className="rounded-xl border border-dashed border-zinc-300 p-8 text-center sm:p-10 dark:border-zinc-700">
              <p className="text-3xl" aria-hidden="true">📋</p>
              <p className="mt-2 font-medium">No bookings yet</p>
              <p className="mt-1 text-sm text-zinc-500">Once you book a service, it will show up here.</p>
              <a href="/booking" className="mt-3 inline-block text-sm font-medium text-emerald-600 hover:underline">
                Browse services →
              </a>
            </div>
          ) : (
            <div className="space-y-3">
              {bookings.map((b) => (
                <div key={b.id} className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{b.productName}</p>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      b.status === "VERIFIED" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                        : b.status === "REJECTED" ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                        : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                    }`}>{b.status}</span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">
                    {b.originalFileName} · {new Date(b.createdAt).toLocaleDateString()}
                  </p>
                  {b.adminNote && (
                    <p className="mt-2 rounded-lg bg-blue-50 p-2 text-xs text-blue-700 dark:bg-blue-900/20 dark:text-blue-300">
                      Admin: {b.adminNote}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "password" && (
        <form onSubmit={handleChangePassword} className="space-y-4" id="panel-password" role="tabpanel">
          <p className="text-sm text-zinc-500">Enter your current password and choose a new one.</p>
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
