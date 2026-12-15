/** Small line icons, one for each industry page. Decoration: the trade's name always prints beside one. */
const PATHS: Record<string, React.ReactNode> = {
  // 15 Dec 2026: the professional firms.
  "accounting-firms": (
    <>
      <rect x="5" y="2.8" width="14" height="18.4" rx="2.6" />
      <path d="M8.5 7h7M8.6 11.4h.01M12 11.4h.01M15.4 11.4h.01M8.6 14.8h.01M12 14.8h.01M8.6 18.2h.01M12 18.2h.01M15.4 14.8v3.4" />
    </>
  ),
  "tax-firms": (
    <>
      <path d="M14.5 2.8H6.6a1.6 1.6 0 0 0-1.6 1.6v15.2a1.6 1.6 0 0 0 1.6 1.6h10.8a1.6 1.6 0 0 0 1.6-1.6V7.3l-4.5-4.5ZM14.5 2.8v4.5H19" />
      <path d="m9.4 16.4 5.2-6" />
      <circle cx="9.9" cy="10.9" r="1.1" />
      <circle cx="14.1" cy="15.9" r="1.1" />
    </>
  ),
  "audit-firms": (
    <>
      <circle cx="10.5" cy="10.5" r="6.7" />
      <path d="m15.4 15.4 5.3 5.3M7.6 10.6l2 2 3.7-3.9" />
    </>
  ),
  "logistics-companies": (
    <>
      <path d="M2.8 6.6h10.4v9.9H2.8zM13.2 10h4.1l3.9 3.9v2.6h-8" />
      <circle cx="7" cy="17.6" r="1.8" />
      <circle cx="17.3" cy="17.6" r="1.8" />
    </>
  ),
  "ecommerce-brands": (
    <>
      <path d="M5.4 8.2h13.2l-1 12H6.4l-1-12Z" />
      <path d="M9 10.6V7a3 3 0 0 1 6 0v3.6" />
    </>
  ),
  "construction-companies": <path d="M3 17.2h18v2.2H3zM5 17.2a7 7 0 0 1 14 0M10 10.6V7h4v3.6" />,
  "insurance-agencies": <path d="M12 2.8 4.8 5.7v5.5c0 4.5 3 8.4 7.2 10 4.2-1.6 7.2-5.5 7.2-10V5.7L12 2.8ZM12 7.6v8.8M8.2 12h7.6" />,
  hvac: <path d="M12 2.5v19M3.8 7.25l16.4 9.5M20.2 7.25 3.8 16.75M9.3 4.4 12 7l2.7-2.6M9.3 19.6 12 17l2.7 2.6M3.2 11.2l3.6-.9-.9-3.6M20.8 12.8l-3.6.9.9 3.6M20.8 11.2l-3.6-.9.9-3.6M3.2 12.8l3.6.9-.9 3.6" />,
  "dental-clinics": (
    <path d="M12 5.6c-1.5-1-3-1.7-4.6-1.5C4.9 4.4 3.6 6.6 4 9.1c.3 2 1 3.4 1.4 5.4.4 2 .7 5.5 2.4 5.5 1.9 0 1.6-5 4.2-5s2.3 5 4.2 5c1.7 0 2-3.5 2.4-5.5.4-2 1.1-3.4 1.4-5.4.4-2.5-.9-4.7-3.4-5-1.6-.2-3.1.5-4.6 1.5Z" />
  ),
  "law-firms": <path d="M12 3v18M7.5 21h9M5 6.5c2.5.8 4.5.8 7 0s4.5-.8 7 0M5 6.5 2.5 13.5a3 3 0 0 0 5 0L5 6.5ZM19 6.5l-2.5 7a3 3 0 0 0 5 0L19 6.5Z" />,
  "walk-in-clinics": (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  "veterinary-clinics": (
    <>
      <circle cx="6" cy="10.5" r="1.9" />
      <circle cx="10" cy="6.3" r="1.9" />
      <circle cx="14.3" cy="6.3" r="1.9" />
      <circle cx="18.2" cy="10.5" r="1.9" />
      <path d="M12.1 11.2c-2.3 0-4.6 2.6-4.6 5.1 0 1.6 1.2 2.6 2.6 2.6 1 0 1.3-.5 2-.5s1 .5 2 .5c1.4 0 2.6-1 2.6-2.6 0-2.5-2.3-5.1-4.6-5.1Z" />
    </>
  ),
  "plumbing-companies": <path d="M12 2.8s6.6 7 6.6 11.6a6.6 6.6 0 0 1-13.2 0C5.4 9.8 12 2.8 12 2.8ZM8.9 14.6a3.2 3.2 0 0 0 3.1 3" />,
};

export function TradeIcon({ slug, className }: { slug: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {PATHS[slug]}
    </svg>
  );
}
