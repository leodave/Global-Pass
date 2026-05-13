'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { User } from '@/lib/types';
import { useToast } from '@/components/Toast';
import { ChevronDown, ChevronUp, Search, Shield, UserIcon, Users } from 'lucide-react';

export default function AdminUsersPage() {
    const { toast } = useToast();
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [expandedId, setExpandedId] = useState<number | null>(null);
    const [actionLoading, setActionLoading] = useState<number | null>(null);

    useEffect(() => {
        api.users.getAll()
            .then((res) => setUsers(res.data))
            .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load'))
            .finally(() => setLoading(false));
    }, []);

    /* const handleToggleActive = async (user: User) => {
         setActionLoading(user.id);
         try {
             const res = await api.users.setActive(user.id, !user.active);
             setUsers((prev) => prev.map((u) => (u.id === user.id ? res.data : u)));
             toast(`User ${!user.active ? 'activated' : 'deactivated'}`, 'success');
         } catch (err) {
             toast(err instanceof Error ? err.message : 'Failed to update', 'error');
         } finally {
             setActionLoading(null);
         }
     };*/

    /* const handleToggleRole = async (user: User) => {
         setActionLoading(user.id);
         try {
             const newRole = user.role === 'ADMIN' ? 'USER' : 'ADMIN';
             const res = await api.users.setRole(user.id, newRole);
             setUsers((prev) => prev.map((u) => (u.id === user.id ? res.data : u)));
             toast(`Role changed to ${newRole}`, 'success');
         } catch (err) {
             toast(err instanceof Error ? err.message : 'Failed to update', 'error');
         } finally {
             setActionLoading(null);
         }
     };
 */
    const filtered = search
        ? users.filter((u) =>
            u.name.toLowerCase().includes(search.toLowerCase()) ||
            u.email.toLowerCase().includes(search.toLowerCase()),
        )
        : users;

    const adminCount = users.filter((u) => u.role === 'ADMIN').length;

    return (
        <div className="space-y-5">
            <div>
                <h1 className="flex items-center gap-2 text-xl font-bold sm:text-2xl">
                    <Users size={22}/> All Users
                </h1>
                <p className="mt-1 text-sm text-zinc-500">{users.length} users · {adminCount} admins</p>
            </div>

            <div className="relative sm:max-w-xs">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"/>
                <input type="text" placeholder="Search by name or email..." value={search}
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
                    <p className="font-medium">No users found</p>
                </div>
            ) : (
                <div className="space-y-2">
                    {filtered.map((u) => (
                        <div key={u.id} className="rounded-xl border border-zinc-200 overflow-hidden dark:border-zinc-800">

                            {/* Row header */}
                            <div
                                className="flex cursor-pointer items-center gap-3 p-4 hover:bg-zinc-50 dark:hover:bg-zinc-900/50"
                                onClick={() => setExpandedId(expandedId === u.id ? null : u.id)}>

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-sm font-bold dark:bg-zinc-800">
                                    {u.name.charAt(0).toUpperCase()}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="font-medium">{u.name}</p>
                                    <p className="text-xs text-zinc-400">{u.email}</p>
                                </div>

                                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      u.role === 'ADMIN'
                          ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                          : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                  }`}>
                    {u.role === 'ADMIN' ? <Shield size={10} className="inline mr-0.5"/> : <UserIcon size={10} className="inline mr-0.5"/>}
                      {u.role}
                  </span>
                                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                                        u.active
                                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                    }`}>
                    {u.active ? 'Active' : 'Inactive'}
                  </span>
                                    {expandedId === u.id
                                        ? <ChevronUp size={14} className="text-zinc-400"/>
                                        : <ChevronDown size={14} className="text-zinc-400"/>}
                                </div>
                            </div>

                            {/* Expanded actions */}
                            {expandedId === u.id && (
                                <div className="border-t border-zinc-100 p-4 space-y-3 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/30">
                                    <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
                                        <div>
                                            <p className="font-medium text-zinc-400">Joined</p>
                                            <p className="mt-0.5">{new Date(u.createdAt).toLocaleDateString()}</p>
                                        </div>
                                        <div>
                                            <p className="font-medium text-zinc-400">Email Verified</p>
                                            <p className="mt-0.5">{u.emailVerified ? '✓ Yes' : '✗ No'}</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {/*<button
                                            onClick={() => handleToggleActive(u)}
                                            disabled={actionLoading === u.id}
                                            className={`rounded-lg px-4 py-2 text-sm font-medium disabled:opacity-50 ${
                                                u.active
                                                    ? 'bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/30'
                                                    : 'bg-green-50 text-green-600 hover:bg-green-100 dark:bg-green-900/20 dark:hover:bg-green-900/30'
                                            }`}>
                                            {actionLoading === u.id ? '...' : u.active ? 'Deactivate Account' : 'Activate Account'}
                                        </button>*/}
                                        {/* <button
                                            onClick={() => handleToggleRole(u)}
                                            disabled={actionLoading === u.id}
                                            className="rounded-lg bg-purple-50 px-4 py-2 text-sm font-medium text-purple-600 hover:bg-purple-100 disabled:opacity-50 dark:bg-purple-900/20 dark:hover:bg-purple-900/30">
                                            {actionLoading === u.id ? '...' : u.role === 'ADMIN' ? 'Remove Admin' : 'Make Admin'}
                                        </button>*/}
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
