export default function BrandMark({ size = 42 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 128 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="brand-mark-bg" x1="14" y1="12" x2="112" y2="116" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fb923c" />
          <stop offset="1" stopColor="#ea580c" />
        </linearGradient>
        <linearGradient id="brand-mark-page" x1="36" y1="24" x2="92" y2="106" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#fff7ed" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="120" height="120" rx="34" fill="url(#brand-mark-bg)" />
      <path
        d="M42 22h28l22 22v52a9 9 0 0 1-9 9H42a9 9 0 0 1-9-9V31a9 9 0 0 1 9-9Z"
        fill="url(#brand-mark-page)"
      />
      <path d="M70 22v14a8 8 0 0 0 8 8h14L70 22Z" fill="#fed7aa" />
      <path d="M48 57h35M48 68h24" stroke="#f97316" strokeLinecap="round" strokeWidth="6" />
      <path
        d="m49 84 7 7 14-15"
        stroke="#c2410c"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="7"
      />
      <path d="m98 24 2.4 6.6L107 33l-6.6 2.4L98 42l-2.4-6.6L89 33l6.6-2.4L98 24Z" fill="#fff7ed" />
    </svg>
  );
}
