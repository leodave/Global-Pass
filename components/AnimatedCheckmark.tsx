"use client";

export default function AnimatedCheckmark({ size = 80 }: { size?: number }) {
  return (
    <svg
      className="checkmark-svg"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 52 52"
      width={size}
      height={size}
      aria-label="Success"
      role="img"
    >
      <circle
        className="checkmark-circle"
        cx="26"
        cy="26"
        r="25"
        fill="none"
        stroke="#059669"
        strokeWidth="2"
      />
      <path
        className="checkmark-check"
        fill="none"
        stroke="#059669"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.1 27.2l7.1 7.2 16.7-16.8"
      />
    </svg>
  );
}
