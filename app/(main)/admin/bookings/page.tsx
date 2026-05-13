'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { Booking } from '@/lib/types';
import { useToast } from '@/components/Toast';
import { ChevronDown, ChevronUp, ClipboardList, ExternalLink, Search, Trash2 } from 'lucide-react';

export default function AdminBookingsPage() {
    const { toast } = useToast();
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        api.bookings.getAll()
            .then((res) => setBookings(res.data))
            .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load'))
            .finally(() => setLoading(false));
    }, []);

    const handleDelete = async (booking: Booking) => {
        if (!confirm(`Delete booking "${booking.name}"? This cannot be undone.`)) {
            return;
        }
        setDeletingId(booking.id);
        try {
            await api.bookings.delete(booking.userId, booking.id);
            setBookings((prev) => prev.filter((b) => b.id !== booking.id));
            toast('Booking deleted', 'success');
        } catch (err) {
            toast(err instanceof Error ? err.message : 'Failed to delete', 'error');
        } finally {
            setDeletingId(null);
        }
    };

    const filtered = search
        ? bookings.filter((b) =>
            b.name?.toLowerCase().includes(search.toLowerCase()) ||
            b.description?.toLowerCase().includes(search.toLowerCase()) ||
            b.pageLink?.toLowerCase().includes(search.toLowerCase()),
        )
        : bookings;

    return (
        <div className="space-y-5">
            <div>
                <h1 className="flex items-center gap-2 text-xl font-bold sm:text-2xl">
                    <ClipboardList size={22}/> All Bookings
                </h1>
                <p className="mt-1 text-sm text-zinc-500">{bookings.length} bookings from all users.</p>
            </div>

            <div className="relative sm:max-w-xs">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"/>
                <input type="text" placeholder="Search bookings..." value={search}
                       onChange={(e) => setSearch(e.target.value)}
                       className="w-full rounded-lg border border-zinc-300 py-2 pl-9 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900"/>
            </div>

            {error && (
                <div className="rounded-lg bg-red-50 p-3 dark:bg-red-900/20">
                    <p className="text-sm text-red-600">{error}</p>
                </div>
            )}

            {loading ? (
                <div className="space-y-3">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="h-16 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-800"/>
                    ))}
                </div>
            ) : filtered.length === 0 ? (
                <div className="rounded-xl border border-dashed border-zinc-300 p-8 text-center dark:border-zinc-700">
                    <p className="font-medium">No bookings found</p>
                </div>
            ) : (
                <div className="space-y-2">
                    {filtered.map((b) => (
                        <div key={b.id} className="rounded-xl border border-zinc-200 overflow-hidden dark:border-zinc-800">

                            {/* Row header */}
                            <div
                                className="flex cursor-pointer items-center gap-3 p-4 hover:bg-zinc-50 dark:hover:bg-zinc-900/50"
                                onClick={() => setExpandedId(expandedId === b.id ? null : b.id)}>
                                <div className="min-w-0 flex-1">
                                    <p className="font-medium truncate">{b.name}</p>
                                    {b.description && (
                                        <p className="truncate text-xs text-zinc-400">{b.description}</p>
                                    )}
                                </div>
                                <div className="flex items-center gap-2">
                                    {b.pageLink && (
                                        <a href={b.pageLink} target="_blank" rel="noopener noreferrer"
                                           onClick={(e) => e.stopPropagation()}
                                           className="flex items-center gap-1 text-xs text-emerald-600 hover:underline">
                                            <ExternalLink size={12}/> Open
                                        </a>
                                    )}
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDelete(b);
                                        }}
                                        disabled={deletingId === b.id}
                                        className="rounded-lg p-1.5 text-red-500 hover:bg-red-50 disabled:opacity-50 dark:hover:bg-red-900/20">
                                        <Trash2 size={14}/>
                                    </button>
                                    {expandedId === b.id
                                        ? <ChevronUp size={14} className="text-zinc-400"/>
                                        : <ChevronDown size={14} className="text-zinc-400"/>}
                                </div>
                            </div>

                            {/* Expanded details */}
                            {expandedId === b.id && (
                                <div className="border-t border-zinc-100 p-4 space-y-2 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/30">
                                    <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                                        <div>
                                            <p className="text-xs font-medium text-zinc-400">Login Username</p>
                                            <p className="mt-0.5 font-mono text-xs">{b.loginUsername || '—'}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-medium text-zinc-400">Login Password</p>
                                            <div className="mt-0.5 flex items-center gap-2">
                                                <p className="font-mono text-xs">
                                                    {showPassword
                                                        ? (b.loginPassword || '—')
                                                        : '••••••••'}
                                                </p>

                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    className="text-xs text-blue-400 hover:underline"
                                                >
                                                    {showPassword ? 'Hide' : 'Show'}
                                                </button>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-xs font-medium text-zinc-400">Page Link</p>
                                            {b.pageLink ? (
                                                <a href={b.pageLink} target="_blank" rel="noopener noreferrer"
                                                   className="mt-0.5 block truncate text-xs text-emerald-600 hover:underline">
                                                    {b.pageLink}
                                                </a>
                                            ) : <p className="mt-0.5 text-xs">—</p>}
                                        </div>
                                        {b.otherDetails && (
                                            <div className="col-span-2 sm:col-span-3">
                                                <p className="text-xs font-medium text-zinc-400">Other Details</p>
                                                <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-300">{b.otherDetails}</p>
                                            </div>
                                        )}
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
