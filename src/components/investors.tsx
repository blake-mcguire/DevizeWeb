import type { ReactNode } from "react";
import { INVESTOR_QUOTES, THESIS_SOURCES, YC_REQUESTS } from "@/lib/offer-copy";
import type { Source } from "@/components/page-parts";

type Cite = (...refs: Source[]) => ReactNode;

/**
 * What investors are saying (the home page shows the quote; /what-we-do shows the quote and
 * the full Y Combinator list). Each page passes its own `cite`, so the numbers match that
 * page's source list.
 */
export function InvestorQuotes({ cite }: { cite: Cite }) {
  return (
    <>
      {INVESTOR_QUOTES.map((q) => (
        <figure key={q.who} className="mt-6">
          <blockquote className="font-[family-name:var(--font-display)] text-[1.375rem] leading-snug text-[var(--color-ink)] md:text-[1.625rem]">
            &ldquo;{q.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-3 text-[0.9375rem] leading-snug text-[var(--color-ink-soft)]">
            <span className="font-bold text-[var(--color-ink)]">{q.who}</span>, {q.role}. {q.when}.
            {cite(THESIS_SOURCES.kutcher, THESIS_SOURCES.soundVentures)}
          </figcaption>
        </figure>
      ))}
    </>
  );
}

export function YcRequests({ cite }: { cite: Cite }) {
  return (
    <>
      <p className="mt-9 font-bold text-[var(--color-ink)]">
        Y Combinator has asked founders for AI-run service businesses in its Requests for Startups, season after season:
        {cite(THESIS_SOURCES.yc)}
      </p>
      <ul className="mt-4 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
        {YC_REQUESTS.map((rfs) => (
          <li key={rfs.title} className="grid grid-cols-1 gap-x-5 gap-y-1 py-3.5 sm:grid-cols-[7rem_minmax(0,1fr)]">
            <span className="text-sm font-bold text-[var(--color-brand)]">{rfs.season}</span>
            <span className="min-w-0 text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">
              <span className="font-bold text-[var(--color-ink)]">{rfs.title}</span> ({rfs.author}). {rfs.line}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
