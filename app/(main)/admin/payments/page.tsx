'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { Payment } from '@/lib/types';
import { PaymentCardSkeleton } from '@/components/Skeleton';
import { useToast } from '@/components/Toast';
import { CheckCircle, ClipboardList, Search, ShieldCheck, Trash2, XCircle } from 'lucide-react';

const STATUS_STYLES: Record<string, string> = {
    PENDING: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    VERIFIED: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    REJECTED: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export default function AdminPaymentsPage() {
    const { toast } = useToast();
    const [payments, setPayments] = useState<Payment[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filter, setFilter] = useState<string>('ALL');
    const [search, setSearch] = useState('');
    const [actionLoading, setActionLoading] = useState<string | null>(null);
    const [adminNotes, setAdminNotes] = useState<Record<string, string>>({});
    const [expandedId, setExpandedId] = useState<string | null>(null);

    useEffect(() => {
        loadPayments();
    }, []);

    const loadPayments = () => {
        setError('');
        setLoading(true);
        api.payments.getAll()
            .then((res) => setPayments(res.data))
            .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load payments'))
            .finally(() => setLoading(false));
    };

    const handleStatusUpdate = async (id: string, status: 'VERIFIED' | 'REJECTED' | 'PENDING') => {
        setActionLoading(id + status);
        try {
            const res = await api.payments.updateStatus(id, { status, adminNote: adminNotes[id] || undefined });
            setPayments((prev) => prev.map((p) => (p.id === id ? res.data : p)));
            toast(`Payment ${status.toLowerCase()}`, 'success');
        } catch (err) {
            toast(err instanceof Error ? err.message : 'Failed to update', 'error');
        } finally {
            setActionLoading(null);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Delete this payment permanently?')) {
            return;
        }
        setActionLoading(id + 'delete');
        try {
            await api.payments.cancel(id);
            setPayments((prev) => prev.filter((p) => p.id !== id));
            toast('Payment deleted', 'success');
        } catch (err) {
            toast(err instanceof Error ? err.message : 'Failed to delete', 'error');
        } finally {
            setActionLoading(null);
        }
    };

    const statusFiltered = filter === 'ALL' ? payments : payments.filter((p) => p.status === filter);
    const filtered = search
        ? statusFiltered.filter((p) =>
            p.userName?.toLowerCase().includes(search.toLowerCase()) ||
            p.userEmail?.toLowerCase().includes(search.toLowerCase()),
        )
        : statusFiltered;

    const counts = {
        ALL: payments.length,
        PENDING: payments.filter((p) => p.status === 'PENDING').length,
        VERIFIED: payments.filter((p) => p.status === 'VERIFIED').length,
        REJECTED: payments.filter((p) => p.status === 'REJECTED').length,
    };

    return (
        <div className="space-y-5 sm:space-y-6">
            <div>
                <h1 className="flex items-center gap-2 text-xl font-bold sm:text-2xl">
                    <ShieldCheck size={22}/> Payment Submissions
                </h1>
                <p className="mt-1 text-sm text-zinc-500">Review and manage all payment submissions.</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1 sm:max-w-xs">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"/>
                    <input type="text" placeholder="Search by user or email..." value={search}
                           onChange={(e) => setSearch(e.target.value)}
                           className="w-full rounded-lg border border-zinc-300 py-2 pl-9 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900"/>
                </div>
                <div className="flex gap-2 overflow-x-auto">
                    {(['ALL', 'PENDING', 'VERIFIED', 'REJECTED'] as const).map((f) => (
                        <button key={f} onClick={() => setFilter(f)}
                                className={`shrink-0 rounded-lg px-3 py-2 text-xs font-medium transition sm:text-sm ${filter === f ? 'bg-emerald-600 text-white' : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400'}`}>
                            {f} ({counts[f]})
                        </button>
                    ))}
                </div>
            </div>

            {error && (
                <div className="rounded-lg bg-red-50 p-3 dark:bg-red-900/20">
                    <p className="text-sm font-medium text-red-600">{error}</p>
                    <button onClick={loadPayments} className="mt-1 text-xs text-red-500 hover:underline">Try again</button>
                </div>
            )}

            {loading ? (
                <div className="space-y-4">{Array.from({ length: 4 }).map((_, i) => <PaymentCardSkeleton key={i}/>)}</div>
            ) : filtered.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-zinc-300 p-8 text-center dark:border-zinc-700">
                    <ClipboardList size={32} className="mx-auto text-zinc-300 dark:text-zinc-600"/>
                    <p className="mt-2 font-medium">No payments found</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {filtered.map((p) => (
                        <div key={p.id} className="rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">

                            {/* Card header — always visible */}
                            <div
                                className="flex cursor-pointer items-center gap-3 p-4 hover:bg-zinc-50 dark:hover:bg-zinc-900/50"
                                onClick={() => setExpandedId(expandedId === p.id ? null : p.id)}>

                                {/* Thumbnail */}
                                {p.imageUrl ? (
                                    <a href={p.imageUrl} target="_blank" rel="noopener noreferrer"
                                       onClick={(e) => e.stopPropagation()}
                                       className="shrink-0">
                                        <img src={p.imageUrl} alt="proof"
                                             className="h-12 w-12 rounded-lg object-cover border border-zinc-200 dark:border-zinc-700 hover:opacity-80 transition-opacity"/>
                                    </a>
                                ) : (
                                    <div
                                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800">
                                        <ShieldCheck size={16} className="text-zinc-300"/>
                                    </div>
                                )}

                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="font-semibold">{p.userName}</span>
                                        <span className="text-xs text-zinc-400">{p.userEmail}</span>
                                    </div>
                                    <p className="text-xs text-zinc-500">
                                        {p.amount ? `${p.currency || 'EUR'} ${p.amount.toFixed(2)}` : 'No amount'} · {new Date(p.createdAt).toLocaleDateString()}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[p.status]}`}>
                    {p.status}
                  </span>
                                    <span className="text-xs text-zinc-400">{expandedId === p.id ? '▲' : '▼'}</span>
                                </div>
                            </div>

                            {/* Expanded actions */}
                            {expandedId === p.id && (
                                <div className="border-t border-zinc-100 p-4 space-y-3 dark:border-zinc-800">

                                    {p.adminNote && (
                                        <div className="rounded-lg bg-blue-50 p-3 text-sm dark:bg-blue-900/20">
                                            <span className="text-xs font-medium text-blue-500">Current admin note:</span>
                                            <p className="mt-0.5 text-blue-700 dark:text-blue-300">{p.adminNote}</p>
                                        </div>
                                    )}

                                    <input
                                        type="text"
                                        placeholder="Admin note (optional)"
                                        value={adminNotes[p.id] || ''}
                                        onChange={(e) => setAdminNotes({ ...adminNotes, [p.id]: e.target.value })}
                                        className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900"
                                    />

                                    {/* Status dropdown + action buttons */}
                                    <div className="flex flex-wrap gap-2">
                                        {p.status !== 'VERIFIED' && (
                                            <button
                                                onClick={() => handleStatusUpdate(p.id, 'VERIFIED')}
                                                disabled={actionLoading === p.id + 'VERIFIED'}
                                                className="flex items-center gap-1.5 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50">
                                                <CheckCircle size={14}/>
                                                {actionLoading === p.id + 'VERIFIED' ? '...' : 'Approve'}
                                            </button>
                                        )}
                                        {p.status !== 'REJECTED' && (
                                            <button
                                                onClick={() => handleStatusUpdate(p.id, 'REJECTED')}
                                                disabled={actionLoading === p.id + 'REJECTED'}
                                                className="flex items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50">
                                                <XCircle size={14}/>
                                                {actionLoading === p.id + 'REJECTED' ? '...' : 'Reject'}
                                            </button>
                                        )}
                                        {p.status !== 'PENDING' && (
                                            <button
                                                onClick={() => handleStatusUpdate(p.id, 'PENDING')}
                                                disabled={actionLoading === p.id + 'PENDING'}
                                                className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-700 dark:hover:bg-zinc-800">
                                                {actionLoading === p.id + 'PENDING' ? '...' : '↩ Revert to Pending'}
                                            </button>
                                        )}
                                        <button
                                            onClick={() => handleDelete(p.id)}
                                            disabled={actionLoading === p.id + 'delete'}
                                            className="ml-auto flex items-center gap-1.5 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50 dark:border-red-900 dark:hover:bg-red-900/20">
                                            <Trash2 size={14}/>
                                            {actionLoading === p.id + 'delete' ? '...' : 'Delete'}
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
