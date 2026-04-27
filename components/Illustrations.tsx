export function EmptyBookingsIllustration({ className = "h-24 w-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect x="25" y="20" width="70" height="85" rx="8" className="stroke-zinc-300 dark:stroke-zinc-600" strokeWidth="2" fill="none" />
      <rect x="35" y="35" width="40" height="4" rx="2" className="fill-zinc-200 dark:fill-zinc-700" />
      <rect x="35" y="45" width="50" height="4" rx="2" className="fill-zinc-200 dark:fill-zinc-700" />
      <rect x="35" y="55" width="30" height="4" rx="2" className="fill-zinc-200 dark:fill-zinc-700" />
      <rect x="35" y="70" width="40" height="4" rx="2" className="fill-zinc-200 dark:fill-zinc-700" />
      <rect x="35" y="80" width="50" height="4" rx="2" className="fill-zinc-200 dark:fill-zinc-700" />
      <circle cx="85" cy="85" r="22" className="fill-emerald-50 dark:fill-emerald-950/30" />
      <circle cx="85" cy="85" r="22" className="stroke-emerald-400 dark:stroke-emerald-600" strokeWidth="2" fill="none" />
      <path d="M78 85h14M85 78v14" className="stroke-emerald-500 dark:stroke-emerald-400" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function EmptySearchIllustration({ className = "h-24 w-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <circle cx="52" cy="52" r="28" className="stroke-zinc-300 dark:stroke-zinc-600" strokeWidth="2.5" fill="none" />
      <line x1="72" y1="72" x2="95" y2="95" className="stroke-zinc-300 dark:stroke-zinc-600" strokeWidth="3" strokeLinecap="round" />
      <path d="M42 48h20M42 56h14" className="stroke-zinc-200 dark:stroke-zinc-700" strokeWidth="2" strokeLinecap="round" />
      <circle cx="52" cy="52" r="8" className="fill-emerald-50 dark:fill-emerald-950/30 stroke-emerald-400 dark:stroke-emerald-600" strokeWidth="1.5" />
    </svg>
  );
}

export function ErrorIllustration({ className = "h-24 w-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="40" className="fill-red-50 dark:fill-red-950/20" />
      <circle cx="60" cy="60" r="40" className="stroke-red-300 dark:stroke-red-700" strokeWidth="2" fill="none" />
      <path d="M60 38v28" className="stroke-red-400 dark:stroke-red-500" strokeWidth="3" strokeLinecap="round" />
      <circle cx="60" cy="78" r="3" className="fill-red-400 dark:fill-red-500" />
    </svg>
  );
}

export function NotFoundIllustration({ className = "h-32 w-32" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <circle cx="80" cy="80" r="55" className="fill-zinc-50 dark:fill-zinc-900" />
      <circle cx="80" cy="80" r="55" className="stroke-zinc-200 dark:stroke-zinc-700" strokeWidth="2" fill="none" />
      <text x="80" y="75" textAnchor="middle" className="fill-zinc-300 dark:fill-zinc-600" fontSize="36" fontWeight="bold" fontFamily="system-ui">404</text>
      <path d="M55 100c5 8 15 12 25 12s20-4 25-12" className="stroke-zinc-300 dark:stroke-zinc-600" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}
