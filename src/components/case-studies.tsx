import { Eyebrow, H2, H3, Section } from "@/components/page-parts";
import { caseStudiesFor } from "@/lib/case-studies";
import { industryBySlug } from "@/lib/industries";

/**
 * The case studies (src/lib/case-studies.ts, where the rules for adding one are). With an
 * `industry`, only that trade's. Renders nothing at all while there are none to show, so a
 * page never carries an empty section or a placeholder.
 */
export function CaseStudies({ industry, tint, className }: { industry?: string; tint?: boolean; className?: string }) {
  const items = caseStudiesFor(industry);
  if (items.length === 0) return null;
  const trade = industry ? industryBySlug(industry) : undefined;

  return (
    <Section id="case-studies" tint={tint} className={className}>
      <div className="max-w-3xl">
        <Eyebrow>{trade ? `Case studies · ${trade.name}` : "Case studies"}</Eyebrow>
        <H2 className="mt-3">What changed in businesses we work with.</H2>
      </div>
      <ul className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {items.map((cs) => (
          <li key={cs.id} id={`case-${cs.id}`} className="flex min-w-0 scroll-mt-24 flex-col rounded-2xl border border-[var(--color-border)] bg-paper p-6 md:p-8">
            {!industry && <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-ink-muted)]">{industryBySlug(cs.industry)?.name ?? cs.industry}</p>}
            <H3 className="mt-2">{cs.client}</H3>
            <p className="mt-3 leading-relaxed text-[var(--color-ink-soft)]">
              <span className="font-bold text-[var(--color-ink)]">The constraint: </span>
              {cs.constraint}
            </p>

            <dl className="mt-6 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {cs.results.map((r) => (
                <div key={r.label} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 py-3">
                  <dt className="text-[0.95rem] text-[var(--color-ink-soft)]">{r.label}</dt>
                  <dd className="whitespace-nowrap text-right tabular-nums">
                    <span className="text-[var(--color-ink-muted)] line-through decoration-[var(--color-ink-muted)]/50">{r.before}</span>
                    <span aria-hidden="true" className="mx-2 text-[var(--color-ink-muted)]">→</span>
                    <span className="sr-only"> to </span>
                    <span className="text-lg font-extrabold text-[var(--color-brand)]">{r.after}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 text-sm font-bold text-[var(--color-ink)]">What we implemented and manage</p>
            <ul className="mt-2 space-y-1.5 text-[0.95rem] leading-relaxed text-[var(--color-ink-soft)]">
              {cs.automated.map((a) => (
                <li key={a} className="flex gap-3">
                  <span className="brand-dot mt-[0.62em] shrink-0" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>

            {cs.quote && (
              <blockquote className="mt-6 border-l-4 border-[var(--color-brand)] pl-4">
                <p className="leading-relaxed text-[var(--color-ink)]">&ldquo;{cs.quote.text}&rdquo;</p>
                <footer className="mt-2 text-sm text-[var(--color-ink-soft)]">{cs.quote.who}</footer>
              </blockquote>
            )}

            <p className="mt-auto pt-6 text-xs leading-relaxed text-[var(--color-ink-muted)]">{cs.measured}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
