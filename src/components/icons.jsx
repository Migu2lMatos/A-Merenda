// Small line-art marks used in place of emoji, so the badges render
// identically across platforms instead of depending on the OS emoji set.

export function TrophyIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M7 4h10v4a5 5 0 0 1-10 0V4Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M7 5H4v1.5A3.5 3.5 0 0 0 7.5 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M17 5h3v1.5A3.5 3.5 0 0 1 16.5 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M12 13v3.5M9 20h6M10 20l.6-3.5h2.8l.6 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MedalIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M9 3 6.5 10M15 3l2.5 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="14.5" r="6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M9.7 14.7l1.6 1.6 3-3.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
