export default function Logo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Globe circle */}
      <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="2" className="text-emerald-600 dark:text-emerald-400" />
      {/* Horizontal line (equator) */}
      <ellipse cx="20" cy="20" rx="17" ry="7" stroke="currentColor" strokeWidth="1.5" className="text-emerald-600/60 dark:text-emerald-400/60" />
      {/* Vertical meridian */}
      <ellipse cx="20" cy="20" rx="7" ry="17" stroke="currentColor" strokeWidth="1.5" className="text-emerald-600/60 dark:text-emerald-400/60" />
      {/* Arrow (pass/payment) going through */}
      <path
        d="M10 28L30 12"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="text-emerald-700 dark:text-emerald-300"
      />
      <path
        d="M24 11L31 12L30 19"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-emerald-700 dark:text-emerald-300"
      />
    </svg>
  );
}
