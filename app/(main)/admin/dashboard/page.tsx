'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { Booking, Payment, User } from '@/lib/types';
import Link from 'next/link';
import { CheckCircle2, ClipboardList, Clock, ShieldCheck, Users, XCircle } from 'lucide-react';
import { useToast } from '@/components/Toast';

export default function AdminDashboardPage() {
    const { toast } = useToast();
    const [users, setUsers] = useState<User[]>([]);
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [payments, setPayments] = useState<Payment[]>([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState<string | null>(null);
    const [adminNotes, setAdminNotes] = useState<Record<string, string>>({});

    useEffect(() => {
        Promise.all([
            api.users.getAll().then((r) => setUsers(r.data)).catch(() => {
            }),
            api.bookings.getAll().then((r) => setBookings(r.data)).catch(() => {
            }),
            api.payments.getAll().then((r) => setPayments(r.data)).catch(() => {
            }),
        ]).finally(() => setLoading(false));
    }, []);

    const handleStatusUpdate = async (id: string, status: 'VERIFIED' | 'REJECTED' | 'PENDING') => {
        setActionLoading(id);
        try {
            const res = await api.payments.updateStatus(id, { status, adminNote: adminNotes[id] || undefined });
            setPayments((prev) => prev.map((p) => (p.id === id ? res.data : p)));
            toast(`Payment ${status.toLowerCase()}`, 'success');
        } catch {
            toast('Failed to update status', 'error');
        } finally {
            setActionLoading(null);
        }
    };

    const pending = payments.filter((p) => p.status === 'PENDING').length;
    const verified = payments.filter((p) => p.status === 'VERIFIED').length;
    const rejected = payments.filter((p) => p.status === 'REJECTED').length;

    const stats = [
        { label: 'Total Users', value: users.length, icon: <Users size={20}/>, color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20', href: '/admin/users' },
        {
            label: 'Total Bookings',
            value: bookings.length,
            icon: <ClipboardList size={20}/>,
            color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20',
            href: '/admin/bookings',
        },
        { label: 'Pending', value: pending, icon: <Clock size={20}/>, color: 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20', href: '/admin/payments' },
        {
            label: 'Verified',
            value: verified,
            icon: <CheckCircle2 size={20}/>,
            color: 'text-green-600 bg-green-50 dark:bg-green-900/20',
            href: '/admin/payments',
        },
        { label: 'Rejected', value: rejected, icon: <XCircle size={20}/>, color: 'text-red-600 bg-red-50 dark:bg-red-900/20', href: '/admin/payments' },
        {
            label: 'Total Payments',
            value: payments.length,
            icon: <ShieldCheck size={20}/>,
            color: 'text-purple-600 bg-purple-50 dark:bg-purple-900/20',
            href: '/admin/payments',
        },
    ];

    if (loading) {
        return (
            <div className="space-y-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-24 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-800"/>
                ))}
            </div>
        );
    }

    const recentPending = payments.filter((p) => p.status === 'PENDING').slice(0, 5);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-xl font-bold sm:text-2xl">Admin Dashboard</h1>
                <p className="mt-1 text-sm text-zinc-500">Overview of your platform.</p>
            </div>

            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {stats.map((s) => (
                    <Link key={s.label} href={s.href} className="card-hover rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
                        <div className="flex items-center gap-3">
                            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${s.color}`}>
                                {s.icon}
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{s.value}</p>
                                <p className="text-xs text-zinc-500">{s.label}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Recent pending payments — actionable inline */}
            {recentPending.length > 0 && (
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <h2 className="text-base font-semibold">Recent Pending Payments</h2>
                        <Link href="/admin/payments" className="text-sm font-medium text-emerald-600 hover:underline">
                            View all →
                        </Link>
                    </div>
                    <div className="space-y-3">
                        {recentPending.map((p) => (
                            <div key={p.id} className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
                                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                    <div className="flex gap-3">
                                        {p.imageUrl && (
                                            <a href={p.imageUrl} target="_blank" rel="noopener noreferrer" className="shrink-0">
                                                <img src={p.imageUrl} alt="proof"
                                                     className="h-14 w-14 rounded-lg object-cover border border-zinc-200 dark:border-zinc-700 hover:opacity-80 transition-opacity"/>
                                            </a>
                                        )}
                                        <div>
                                            <p className="font-medium">{p.userName}</p>
                                            <p className="text-xs text-zinc-400">{p.userEmail}</p>
                                            <p className="mt-0.5 text-xs text-zinc-500">
                                                {p.amount ? `${p.currency || 'EUR'} ${p.amount.toFixed(2)}` : 'No amount'} · {new Date(p.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2 sm:items-end">
                                        <input
                                            type="text"
                                            placeholder="Admin note (optional)"
                                            value={adminNotes[p.id] || ''}
                                            onChange={(e) => setAdminNotes({ ...adminNotes, [p.id]: e.target.value })}
                                            className="w-full rounded-lg border border-zinc-300 px-3 py-1.5 text-xs outline-none focus:border-emerald-500 dark:border-zinc-700 dark:bg-zinc-900 sm:w-48"
                                        />
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleStatusUpdate(p.id, 'VERIFIED')}
                                                disabled={actionLoading === p.id}
                                                className="flex items-center gap-1 rounded-lg bg-green-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-700 disabled:opacity-50">
                                                <CheckCircle2 size={12}/> Approve
                                            </button>
                                            <button
                                                onClick={() => handleStatusUpdate(p.id, 'REJECTED')}
                                                disabled={actionLoading === p.id}
                                                className="flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700 disabled:opacity-50">
                                                <XCircle size={12}/> Reject
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
