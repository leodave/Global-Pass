'use client';

import { useEffect, useRef, useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { api } from '@/lib/api';
import { Booking, Payment } from '@/lib/types';
import AuthGuard from '@/components/AuthGuard';
import { PaymentCardSkeleton } from '@/components/Skeleton';
import { EmptyBookingsIllustration } from '@/components/Illustrations';
import { useToast } from '@/components/Toast';
import { CheckCircle2, Clock, Upload, XCircle } from 'lucide-react';
import Link from 'next/link';

const ALLOWED_TYPES = [
    'image/png', 'image/jpeg', 'image/webp', 'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
const MAX_SIZE = 10 * 1024 * 1024;

function MyBookingsContent() {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [cancellingId, setCancellingId] = useState<string | null>(null);
    const [reuploadingId, setReuploadingId] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const reuploadTargetId = useRef<string | null>(null);
    const { toast } = useToast();
    const [payments, setPayments] = useState<Payment[]>([]);
    const [bookings, setBookings] = useState<Booking[]>([]);

    useEffect(() => {
        if (user) {
            Promise.all([
                api.payments.getMy(),
                api.bookings.getByUser(user.id),
            ])
                .then(([paymentsRes, bookingsRes]) => {
                    setPayments(paymentsRes.data);
                    setBookings(bookingsRes.data);
                })
                .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load bookings.'))
                .finally(() => setLoading(false));
        }
    }, [user]);

    const handleCancel = async (id: string) => {
        if (!confirm('Cancel this payment? This cannot be undone.')) {
            return;
        }
        setCancellingId(id);
        try {
            await api.payments.cancel(id);
            setPayments((prev) => prev.filter((p) => p.id !== id));
            toast('Payment cancelled', 'success');
        } catch (err) {
            toast(err instanceof Error ? err.message : 'Failed to cancel', 'error');
        } finally {
            setCancellingId(null);
        }
    };

    const handleReuploadClick = (id: string) => {
        reuploadTargetId.current = id;
        fileInputRef.current?.click();
    };

    const handleReuploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        const id = reuploadTargetId.current;
        if (!file || !id) {
            return;
        }
        if (file.size > MAX_SIZE) {
            toast('File exceeds 10MB limit.', 'error');
            return;
        }
        if (!ALLOWED_TYPES.includes(file.type)) {
            toast('File type not supported.', 'error');
            return;
        }
        setReuploadingId(id);
        try {
            const res = await api.payments.reupload(id, file);
            setPayments((prev) => prev.map((p) => (p.id === id ? res.data : p)));
            toast('File replaced successfully', 'success');
        } catch (err) {
            toast(err instanceof Error ? err.message : 'Failed to replace file', 'error');
        } finally {
            setReuploadingId(null);
            reuploadTargetId.current = null;
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    return (
        <div className="relative mx-auto max-w-5xl space-y-5 sm:space-y-6">
            <div
                className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-indigo-100 via-purple-50 to-violet-100 dark:from-indigo-950/30 dark:via-black dark:to-violet-950/30"/>

            {/* Header */}
            <div className="flex items-center gap-4">
                <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 shrink-0" aria-hidden="true">
                    <rect width="56" height="56" rx="14" className="fill-indigo-50 dark:fill-indigo-950/30"/>
                    <rect x="14" y="10" width="28" height="36" rx="4" className="fill-white dark:fill-zinc-700"/>
                    <rect x="14" y="10" width="28" height="36" rx="4" className="stroke-indigo-400 dark:stroke-indigo-500" strokeWidth="2" fill="none"/>
                    <rect x="19" y="16" width="18" height="3" rx="1.5" className="fill-indigo-500"/>
                    <rect x="19" y="22" width="10" height="2.5" rx="1" className="fill-zinc-300 dark:fill-zinc-500"/>
                    <circle cx="37" cy="23" r="3.5" className="fill-amber-400"/>
                    <rect x="19" y="28" width="10" height="2.5" rx="1" className="fill-zinc-300 dark:fill-zinc-500"/>
                    <circle cx="37" cy="29" r="3.5" className="fill-emerald-500"/>
                    <rect x="19" y="34" width="10" height="2.5" rx="1" className="fill-zinc-300 dark:fill-zinc-500"/>
                    <circle cx="37" cy="35" r="3.5" className="fill-amber-400"/>
                </svg>
                <div>
                    <h1 className="text-xl font-bold sm:text-2xl">My Bookings</h1>
                    <p className="mt-0.5 text-sm text-zinc-500">Track your payment submissions and booking status.</p>
                </div>
            </div>

            {/* Hidden file input for reupload */}
            <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".png,.jpg,.jpeg,.webp,.pdf,.doc,.docx"
                onChange={handleReuploadFile}
            />

            {/* Error */}
            {error && (
                <div className="rounded-lg bg-red-50 p-3 dark:bg-red-900/20" role="alert">
                    <p className="text-sm font-medium text-red-600">⚠️ {error}</p>
                </div>
            )}

            {/* Loading */}
            {loading ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <PaymentCardSkeleton key={i}/>
                    ))}
                </div>

                /* Empty state */
            ) : payments.length === 0 ? (
                <div className="rounded-xl border border-dashed border-zinc-300 p-8 text-center sm:p-10 dark:border-zinc-700">
                    <EmptyBookingsIllustration className="mx-auto h-24 w-24"/>
                    <p className="mt-3 font-medium">No bookings yet</p>
                    <p className="mt-1 text-sm text-zinc-500">Once you book a service, it will show up here.</p>
                    <Link href="/booking" className="mt-3 inline-block text-sm font-medium text-emerald-600 hover:underline">
                        Browse services →
                    </Link>
                </div>

                /* Payments grid */
            ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {payments.map((p) => {
                        const booking = bookings.find((b) => b.id === p.bookingId);
                        return (
                            <div key={p.id} className="card-hover rounded-xl border border-zinc-200 p-3 dark:border-zinc-800">

                                {/* Top row: name + status */}
                                <div className="flex items-center justify-between gap-2">
                                    <div className="flex min-w-0 items-center gap-1.5">
                                        {p.status === 'VERIFIED'
                                            ? <CheckCircle2 size={14} className="shrink-0 text-green-500"/>
                                            : p.status === 'REJECTED'
                                                ? <XCircle size={14} className="shrink-0 text-red-500"/>
                                                : <Clock size={14} className="shrink-0 text-yellow-500"/>}
                                        <p className="truncate text-sm font-semibold">
                                            {booking?.name ?? 'Unnamed Service'}
                                        </p>
                                    </div>
                                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
                                        p.status === 'VERIFIED'
                                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                            : p.status === 'REJECTED'
                                                ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                                : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                                    }`}>
                                        {p.status}
                                    </span>
                                </div>

                                {/* Image + details side by side */}
                                <div className="mt-2 flex gap-2">

                                    {/* Thumbnail */}
                                    {p.imageUrl ? (
                                        <a href={p.imageUrl} target="_blank" rel="noopener noreferrer" className="shrink-0">
                                            <img
                                                src={p.imageUrl}
                                                alt="Payment proof"
                                                className="h-16 w-16 rounded-md object-cover border border-zinc-200 dark:border-zinc-700 hover:opacity-90 transition-opacity"
                                            />
                                        </a>
                                    ) : (
                                        <div
                                            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md border border-dashed border-zinc-300 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/50">
                                            <Upload size={14} className="text-zinc-300 dark:text-zinc-600"/>
                                        </div>
                                    )}

                                    {/* Details */}
                                    <div className="min-w-0 flex-1 space-y-0.5">
                                        {p.amount && (
                                            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                                                {p.currency || 'EUR'} {p.amount.toFixed(2)}
                                            </p>
                                        )}
                                        <p className="text-xs text-zinc-400">
                                            {new Date(p.createdAt).toLocaleDateString()}
                                        </p>
                                        {booking?.pageLink && (
                                            <a
                                                href={booking.pageLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="block truncate text-xs text-emerald-600 hover:underline"
                                            >

                                                {booking.pageLink}
                                            </a>
                                        )}

                                        {booking?.description && (
                                            <p className="truncate text-xs text-zinc-500">{booking.description}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Admin note */}
                                {p.adminNote && (
                                    <p className="mt-2 rounded-lg bg-blue-50 p-2 text-xs text-blue-700 dark:bg-blue-900/20 dark:text-blue-300">
                                        Admin: {p.adminNote}
                                    </p>
                                )}

                                {/* Actions */}
                                {p.status === 'PENDING' && (
                                    <div className="mt-2 flex items-center gap-3 border-t border-zinc-100 pt-2 dark:border-zinc-700">
                                        <button
                                            onClick={() => handleReuploadClick(p.id)}
                                            disabled={reuploadingId === p.id}
                                            className="flex items-center gap-1 text-xs text-emerald-600 hover:underline disabled:opacity-50">
                                            <Upload size={12}/> {reuploadingId === p.id ? 'Uploading...' : 'Replace file'}
                                        </button>
                                        <button
                                            onClick={() => handleCancel(p.id)}
                                            disabled={cancellingId === p.id}
                                            className="text-xs text-red-600 hover:underline disabled:opacity-50">
                                            {cancellingId === p.id ? 'Cancelling...' : 'Cancel'}
                                        </button>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default function MyBookingsPage() {
    return (
        <AuthGuard>
            <MyBookingsContent/>
        </AuthGuard>
    );
}
