"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { Payment } from "@/lib/types";
import { PaymentCardSkeleton } from "@/components/Skeleton";
import { useToast } from "@/components/Toast";
import { ShieldCheck, Search, Image, FileText, File, FileSpreadsheet, Paperclip, CheckCircle, XCircle, ClipboardList } from "lucide-react";
import { ReactNode } from "react";

const STATUS_STYLES: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  VERIFIED: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  REJECTED: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

const FILE_ICONS: Record<string, ReactNode> = {
  "image/": <Image size={16} className="text-zinc-400" />,
  "application/pdf": <FileText size={16} className="text-zinc-400" />,
  "application/msword": <File size={16} className="text-zinc-400" />,
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": <File size={16} className="text-zinc-400" />,
  "application/vnd.ms-excel": <FileSpreadsheet size={16} className="text-zinc-400" />,
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": <FileSpreadsheet size={16} className="text-zinc-400" />,
};

function getFileIcon(ct: string) {
  if (ct.startsWith("image/")) return FILE_ICONS["image/"];
  return FILE_ICONS[ct] || <Paperclip size={16} className="text-zinc-400" />;
}

function formatSize(bytes: number) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / 1024 / 1024).toFixed(2) + " MB";
}

export default function AdminPaymentsPage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<string>("ALL");
  const [search, setSearch] = useState("");
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [adminNotes, setAdminNotes] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!authLoading && (!user || user.role !== "ADMIN")) {
      router.push("/home");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user?.role === "ADMIN") loadPayments();
  }, [user]);

  const loadPayments = () => {
    setError("");
    setLoading(true);
    api.payments.getAll()
      .then((res) => setPayments(res.data))
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load payments"))
      .finally(() => setLoading(false));
  };

  const handleStatusUpdate = async (id: string, status: "VERIFIED" | "REJECTED" | "PENDING") => {
    setActionLoading(id);
    try {
      const res = await api.payments.updateStatus(id, status, adminNotes[id] || undefined);
      setPayments((prev) => prev.map((p) => (p.id === id ? res.data : p)));
      toast(`Payment ${status.toLowerCase()}`, "success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update status");
    } finally {
      setActionLoading(null);
    }
  };

  if (authLoading || !user || user.role !== "ADMIN") {
    return (
      <div className="flex flex-1 items-center justify-center py-24">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-300 border-t-emerald-600" role="status" aria-label="Loading" />
      </div>
    );
  }

  const statusFiltered = filter === "ALL" ? payments : payments.filter((p) => p.status === filter);
  const filtered = search
    ? statusFiltered.filter((p) =>
        p.userName.toLowerCase().includes(search.toLowerCase()) ||
        p.userEmail.toLowerCase().includes(search.toLowerCase()) ||
        p.bookingName.toLowerCase().includes(search.toLowerCase())
      )
    : statusFiltered;

  const counts = {
    ALL: payments.length,
    PENDING: payments.filter((p) => p.status === "PENDING").length,
    VERIFIED: payments.filter((p) => p.status === "VERIFIED").length,
    REJECTED: payments.filter((p) => p.status === "REJECTED").length,
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-xl font-bold sm:text-2xl"><ShieldCheck size={22} /> Payment Submissions</h1>
        <p className="mt-1 text-sm text-zinc-500">Review uploaded payment proofs and approve or reject them.</p>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input type="text" placeholder="Search by user or service..." value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-zinc-300 py-2 pl-9 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900" />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {(["ALL", "PENDING", "VERIFIED", "REJECTED"] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`shrink-0 rounded-lg px-3 py-2 text-xs font-medium transition sm:text-sm ${filter === f ? "bg-emerald-600 text-white" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"}`}>
              {f} ({counts[f]})
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 p-3 dark:bg-red-900/20" role="alert">
          <p className="text-sm font-medium text-red-600">{error}</p>
          <button onClick={loadPayments} className="mt-1 text-xs text-red-500 hover:underline">Try again</button>
        </div>
      )}

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => <PaymentCardSkeleton key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 p-8 text-center dark:border-zinc-700">
          <ClipboardList size={32} className="mx-auto text-zinc-300 dark:text-zinc-600" />
          <p className="mt-2 font-medium">No {filter !== "ALL" ? filter.toLowerCase() : ""} payments{search ? ` matching "${search}"` : ""}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((p) => (
            <div key={p.id} className="rounded-xl border border-zinc-200 p-4 sm:p-5 dark:border-zinc-800">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">{p.userName}</span>
                    <span className="text-xs text-zinc-400">{p.userEmail}</span>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[p.status]}`}>{p.status}</span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-500">
                    Service: <span className="font-medium text-zinc-900 dark:text-white">{p.bookingName}</span>
                    {p.amount ? <span className="ml-2 font-semibold text-emerald-600 dark:text-emerald-400">EUR {p.amount.toFixed(2)}</span> : null}
                  </p>
                  <p className="text-xs text-zinc-400">{new Date(p.createdAt).toLocaleString()}</p>
                </div>

                <a href={api.payments.getFileUrl(p.id)} target="_blank" rel="noopener noreferrer"
                  className="flex shrink-0 items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-sm transition hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800">
                  {getFileIcon(p.contentType)}
                  <div className="min-w-0">
                    <p className="max-w-[150px] truncate text-xs font-medium">{p.originalFileName}</p>
                    <p className="text-xs text-zinc-400">{formatSize(p.fileSize)}</p>
                  </div>
                  <span className="text-xs text-emerald-600">View →</span>
                </a>
              </div>

              {p.note && (
                <div className="mt-3 rounded-lg bg-zinc-50 p-3 text-sm dark:bg-zinc-900">
                  <span className="text-xs font-medium text-zinc-400">User note:</span>
                  <p className="mt-0.5 text-zinc-600 dark:text-zinc-300">{p.note}</p>
                </div>
              )}

              {p.adminNote && (
                <div className="mt-2 rounded-lg bg-blue-50 p-3 text-sm dark:bg-blue-900/20">
                  <span className="text-xs font-medium text-blue-500">Admin note:</span>
                  <p className="mt-0.5 text-blue-700 dark:text-blue-300">{p.adminNote}</p>
                </div>
              )}

              {p.status === "PENDING" && (
                <div className="mt-3 space-y-3 border-t border-zinc-100 pt-3 dark:border-zinc-800">
                  <input type="text" placeholder="Admin note (optional)"
                    value={adminNotes[p.id] || ""}
                    onChange={(e) => setAdminNotes({ ...adminNotes, [p.id]: e.target.value })}
                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900" />
                  <div className="flex gap-2">
                    <button onClick={() => handleStatusUpdate(p.id, "VERIFIED")}
                      disabled={actionLoading === p.id}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-green-600 py-2.5 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50">
                      {actionLoading === p.id ? "..." : <><CheckCircle size={14} /> Approve</>}
                    </button>
                    <button onClick={() => handleStatusUpdate(p.id, "REJECTED")}
                      disabled={actionLoading === p.id}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-red-600 py-2.5 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50">
                      {actionLoading === p.id ? "..." : <><XCircle size={14} /> Reject</>}
                    </button>
                  </div>
                </div>
              )}

              {(p.status === "VERIFIED" || p.status === "REJECTED") && (
                <div className="mt-3 border-t border-zinc-100 pt-3 dark:border-zinc-800">
                  <button onClick={() => handleStatusUpdate(p.id, "PENDING")}
                    disabled={actionLoading === p.id}
                    className="text-xs text-zinc-500 hover:text-zinc-700 hover:underline disabled:opacity-50 dark:hover:text-zinc-300">
                    {actionLoading === p.id ? "..." : "↩ Revert to Pending"}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
