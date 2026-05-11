'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import AuthGuard from '@/components/AuthGuard';
import { useToast } from '@/components/Toast';
import { sanitizeInput } from '@/lib/types';
import FadeIn from '@/components/FadeIn';
import Link from 'next/link';
import { Calculator, CheckCircle, ChevronLeft, ChevronRight, ClipboardList, File, FileText, Image, Send, Upload, X } from 'lucide-react';

const STEPS = ['Service Details', 'Payment Proof', 'Review & Submit'];

const ALLOWED_TYPES = [
    'image/png', 'image/jpeg', 'image/webp', 'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
const MAX_SIZE = 10 * 1024 * 1024;

function getFileIcon(type: string) {
    if (type.startsWith('image/')) {
        return <Image size={16} className="text-blue-500"/>;
    }
    if (type.includes('pdf')) {
        return <FileText size={16} className="text-red-500"/>;
    }
    return <File size={16} className="text-zinc-400"/>;
}

function formatSize(bytes: number) {
    if (bytes < 1024) {
        return bytes + ' B';
    }
    if (bytes < 1024 * 1024) {
        return (bytes / 1024).toFixed(1) + ' KB';
    }
    return (bytes / 1024 / 1024).toFixed(2) + ' MB';
}

function BookingContent() {
    const { user } = useAuth();
    const { toast } = useToast();
    const [step, setStep] = useState(0);
    const [eurRate, setEurRate] = useState(0);
    const [form, setForm] = useState({
        name: '',
        description: '',
        pageLink: '',
        loginUsername: '',
        loginPassword: '',
        otherDetails: '',
    });
    const [amount, setAmount] = useState('');
    const [currency, setCurrency] = useState('EUR');
    const [file, setFile] = useState<File | null>(null);
    const [note, setNote] = useState('');
    const [fileError, setFileError] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        fetch('/api/rates')
            .then((res) => res.json())
            .then((data) => {
                if (data.allLastprice?.EUR) {
                    setEurRate(data.allLastprice.EUR);
                }
            })
            .catch(() => {
            });
    }, []);

    const etbAmount = amount && eurRate ? (parseFloat(amount) * eurRate).toFixed(2) : '';
    const update = (field: string, value: string) => setForm((prev) => ({ ...prev, [field]: value }));

    const validateStep1 = () => {
        if (sanitizeInput(form.name).length < 3) {
            return 'Please enter the service name.';
        }
        if (!form.pageLink.startsWith('http')) {
            return 'Please enter a valid URL.';
        }
        if (!form.loginUsername.trim()) {
            return 'Please enter the login username.';
        }
        if (!form.loginPassword.trim()) {
            return 'Please enter the login password.';
        }
        return '';
    };

    const validateStep2 = () => {
        if (!amount || parseFloat(amount) <= 0) {
            return 'Please enter a valid amount.';
        }
        if (!currency) {
            return 'Please select a currency.';
        }
        // if (!file) return "Please upload your payment proof."; // re-enable when file upload is ready
        return '';
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFileError('');
        const f = e.target.files?.[0];
        if (!f) {
            return;
        }
        if (f.size > MAX_SIZE) {
            setFileError('File exceeds 10MB limit.');
            return;
        }
        if (!ALLOWED_TYPES.includes(f.type)) {
            setFileError('File type not supported.');
            return;
        }
        setFile(f);
    };

    const goNext = () => {
        setError('');
        if (step === 0) {
            const err = validateStep1();
            if (err) {
                setError(err);
                return;
            }
        }
        if (step === 1) {
            const err = validateStep2();
            if (err) {
                setError(err);
                return;
            }
        }
        setStep((s) => Math.min(s + 1, 2));
    };

    const goBack = () => {
        setError('');
        setStep((s) => Math.max(s - 1, 0));
    };

    const handleSubmit = async () => {
        if (!user) {
            return;
        } // removed: || !file  (re-add when file upload is re-enabled)
        setError('');
        setLoading(true);
        try {
            const bookingRes = await api.bookings.create(user.id, {
                name: sanitizeInput(form.name),
                description: sanitizeInput(form.description),
                pageLink: form.pageLink,
                loginUsername: form.loginUsername,
                loginPassword: form.loginPassword,
                otherDetails: sanitizeInput(form.otherDetails),
            });

            await api.payments.upload(
                bookingRes.data.id,
                parseFloat(amount),
                currency,
                // file ?? undefined,   // future: re-enable file
                // note || undefined,   // future: re-enable note
            );

            setSubmitted(true);
            toast('Booking submitted successfully!', 'success');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to submit. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <div className="relative mx-auto max-w-lg">
                <div
                    className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-amber-100 via-yellow-50 to-orange-100 dark:from-amber-950/30 dark:via-black dark:to-orange-950/30"/>
                <FadeIn direction="scale">
                    <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30">
                            <CheckCircle size={32} className="text-emerald-600 dark:text-emerald-400"/>
                        </div>
                        <h2 className="mt-4 text-xl font-bold">Booking Submitted!</h2>
                        <p className="mt-2 text-sm text-zinc-500">We&apos;ve received your request and payment proof. We&apos;ll review within 24 hours.</p>
                        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
                            <Link href="/my-bookings" className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700">View
                                My Bookings</Link>
                            <button onClick={() => {
                                setSubmitted(false);
                                setStep(0);
                                setFile(null);
                                setNote('');
                                setAmount('');
                                setCurrency('EUR');
                                setForm({ name: '', description: '', pageLink: '', loginUsername: '', loginPassword: '', otherDetails: '' });
                            }}
                                    className="rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800">Book
                                Another
                            </button>
                        </div>
                    </div>
                </FadeIn>
            </div>
        );
    }

    return (
        <div className="relative mx-auto max-w-lg space-y-5">
            <div
                className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-amber-100 via-yellow-50 to-orange-100 dark:from-amber-950/30 dark:via-black dark:to-orange-950/30"/>

            <FadeIn>
                <div className="flex items-center gap-3">
                    <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400">
                        <ClipboardList size={22}/>
                    </div>
                    <div>
                        <h1 className="text-xl font-bold sm:text-2xl">Book a Service</h1>
                        <p className="mt-0.5 text-sm text-zinc-500">3 steps to complete your booking.</p>
                    </div>
                </div>
            </FadeIn>

            {/* Progress */}
            <div className="flex items-center gap-2">
                {STEPS.map((s, i) => (
                    <div key={s} className="flex flex-1 items-center gap-2">
                        <div
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all ${i < step ? 'bg-emerald-600 text-white' : i === step ? 'bg-emerald-600 text-white ring-2 ring-emerald-300 dark:ring-emerald-700' : 'bg-zinc-200 text-zinc-500 dark:bg-zinc-700'}`}>
                            {i < step ? <CheckCircle size={14}/> : i + 1}
                        </div>
                        <span
                            className={`hidden text-xs font-medium sm:block ${i <= step ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-400'}`}>{s}</span>
                        {i < STEPS.length - 1 && <div className={`h-px flex-1 ${i < step ? 'bg-emerald-400' : 'bg-zinc-200 dark:bg-zinc-700'}`}/>}
                    </div>
                ))}
            </div>

            {error && <div className="rounded-lg bg-red-50 p-3 dark:bg-red-900/20"><p className="text-sm font-medium text-red-600">{error}</p></div>}

            <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">

                {/* Step 1: Service Details */}
                {step === 0 && (
                    <div className="space-y-3 animate-fade-up">
                        <h2 className="text-base font-semibold">Service Details</h2>
                        <div>
                            <label className="mb-1 block text-xs font-medium text-zinc-500">Service Name *</label>
                            <input type="text" required value={form.name} onChange={(e) => update('name', e.target.value)}
                                   placeholder="e.g. Netflix, University tuition, Amazon order..."
                                   className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900"/>
                        </div>
                        <div>
                            <label className="mb-1 block text-xs font-medium text-zinc-500">Description</label>
                            <textarea rows={2} value={form.description} onChange={(e) => update('description', e.target.value)}
                                      placeholder="What exactly do you need us to pay for?"
                                      className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900"/>
                        </div>
                        <div>
                            <label className="mb-1 block text-xs font-medium text-zinc-500">Payment Page Link *</label>
                            <input type="url" required value={form.pageLink} onChange={(e) => update('pageLink', e.target.value)}
                                   placeholder="https://..."
                                   className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900"/>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                            <div>
                                <label className="mb-1 block text-xs font-medium text-zinc-500">Login Username *</label>
                                <input type="text" value={form.loginUsername} onChange={(e) => update('loginUsername', e.target.value)}
                                       placeholder="Your account username"
                                       className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900"/>
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-medium text-zinc-500">Login Password *</label>
                                <input type="password" value={form.loginPassword} onChange={(e) => update('loginPassword', e.target.value)}
                                       placeholder="Your account password"
                                       className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900"/>
                            </div>
                        </div>
                        <div>
                            <label className="mb-1 block text-xs font-medium text-zinc-500">Other Details</label>
                            <textarea rows={2} value={form.otherDetails} onChange={(e) => update('otherDetails', e.target.value)}
                                      placeholder="Any special instructions, deadlines, etc."
                                      className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900"/>
                        </div>
                    </div>
                )}

                {/* Step 2: Payment — amount, currency, file upload, note */}
                {step === 1 && (
                    <div className="space-y-4 animate-fade-up">
                        <h2 className="text-base font-semibold">Payment Details & Proof</h2>

                        <div className="grid grid-cols-[1fr_80px] gap-2">
                            <div>
                                <label className="mb-1 block text-xs font-medium text-zinc-500">Amount *</label>
                                <input type="number" min="0" step="any" required value={amount} onChange={(e) => setAmount(e.target.value)}
                                       placeholder="0.00"
                                       className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900"/>
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-medium text-zinc-500">Currency</label>
                                <select value={currency} onChange={(e) => setCurrency(e.target.value)}
                                        className="w-full rounded-md border border-zinc-300 px-2 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900">
                                    <option value="EUR">EUR</option>
                                    <option value="USD">USD</option>
                                    <option value="GBP">GBP</option>
                                    <option value="SAR">SAR</option>
                                </select>
                            </div>
                        </div>
                        {eurRate > 0 && amount && (
                            <div className="flex items-center gap-1.5 rounded-md bg-emerald-50 px-3 py-2 text-xs dark:bg-emerald-950/20">
                                <Calculator size={12} className="text-emerald-600"/>
                                <span>≈ <span
                                    className="font-semibold text-emerald-600 dark:text-emerald-400">{parseFloat(etbAmount).toLocaleString()} ETB</span></span>
                            </div>
                        )}

                        <div className="border-t border-zinc-200 pt-4 dark:border-zinc-700">
                            <p className="mb-2 text-xs font-medium text-zinc-500">Upload Payment Proof *</p>
                            {!file ? (
                                <label
                                    className="flex cursor-pointer flex-col items-center gap-3 rounded-lg border-2 border-dashed border-zinc-300 p-6 transition hover:border-emerald-400 dark:border-zinc-700">
                                    <Upload size={28} className="text-zinc-400"/>
                                    <span className="text-sm font-medium">Click to upload</span>
                                    <span className="text-xs text-zinc-400">PNG, JPG, PDF, DOC — Max 10MB</span>
                                    <input type="file" className="hidden" accept=".png,.jpg,.jpeg,.webp,.pdf,.doc,.docx" onChange={handleFileChange}/>
                                </label>
                            ) : (
                                <div
                                    className="flex items-center gap-3 rounded-lg border border-emerald-200 bg-emerald-50/30 p-3 dark:border-emerald-800 dark:bg-emerald-950/10">
                                    {getFileIcon(file.type)}
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-medium">{file.name}</p>
                                        <p className="text-xs text-zinc-400">{formatSize(file.size)}</p>
                                    </div>
                                    <button onClick={() => setFile(null)} className="text-zinc-400 hover:text-red-500"><X size={16}/></button>
                                </div>
                            )}
                            {fileError && <p className="mt-1 text-xs text-red-600">{fileError}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-zinc-500">Payment Reference (optional)</label>
                            <input type="text" value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. CBE ref #12345, transaction ID..."
                                   className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900"/>
                        </div>
                    </div>
                )}

                {/* Step 3: Review */}
                {step === 2 && (
                    <div className="space-y-4 animate-fade-up">
                        <h2 className="text-base font-semibold">Review Your Booking</h2>
                        <div className="space-y-2 rounded-lg bg-zinc-50 p-4 text-sm dark:bg-zinc-800/50">
                            <div className="flex justify-between"><span className="text-zinc-500">Service</span><span className="font-medium">{form.name}</span>
                            </div>
                            {form.description && <div className="flex justify-between"><span className="text-zinc-500">Description</span><span
                                className="max-w-[200px] truncate font-medium">{form.description}</span></div>}
                            <div className="flex justify-between"><span className="text-zinc-500">Link</span><span
                                className="max-w-[200px] truncate font-medium text-emerald-600">{form.pageLink}</span></div>
                            {form.loginUsername && <div className="flex justify-between"><span className="text-zinc-500">Username</span><span
                                className="font-medium">{form.loginUsername}</span></div>}
                            {form.otherDetails && <div><span className="text-zinc-500">Details</span><p className="mt-1 text-xs">{form.otherDetails}</p></div>}
                            <div className="border-t border-zinc-200 dark:border-zinc-700"/>
                            <div className="flex justify-between"><span className="text-zinc-500">Amount</span><span
                                className="font-bold text-emerald-600">{currency} {amount}</span></div>
                            {etbAmount && <div className="flex justify-between"><span className="text-zinc-500">≈ ETB</span><span
                                className="font-medium">{parseFloat(etbAmount).toLocaleString()}</span></div>}
                            {file && <div className="flex items-center gap-2">{getFileIcon(file.type)}<span
                                className="text-xs">{file.name} ({formatSize(file.size)})</span></div>}
                            {note &&
                                <div className="flex justify-between"><span className="text-zinc-500">Reference</span><span className="text-xs">{note}</span>
                                </div>}
                        </div>
                    </div>
                )}

                <div className="mt-5 flex gap-3">
                    {step > 0 && <button onClick={goBack}
                                         className="flex items-center gap-1 rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800">
                        <ChevronLeft size={14}/> Back</button>}
                    <div className="flex-1"/>
                    {step < 2 ? (
                        <button onClick={goNext}
                                className="btn-glow flex items-center gap-1 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700">Next <ChevronRight
                            size={14}/></button>
                    ) : (
                        <button onClick={handleSubmit} disabled={loading}
                                className="btn-glow flex items-center gap-1.5 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50">
                            <Send size={14}/> {loading ? 'Submitting...' : 'Submit Booking'}</button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function BookingPage() {
    return (<AuthGuard><BookingContent/></AuthGuard>);
}
