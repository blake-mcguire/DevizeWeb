import Link from "next/link";
import { ArrowLink, Eyebrow, GetInTouch, H2, Section, Sources, type Source } from "@/components/page-parts";
import { industryBySlug } from "@/lib/industries";
import { OFFER } from "@/lib/offer-copy";

/**
 * All that the six trade pages share, kept small on purpose, so the pages stay free to
 * differ everywhere else. The shared fine print (not legal advice, results, the extra
 * rules for healthcare and legal) is in the footer, on every page, and not repeated here.
 */

/** The panel's link on a trade page's hero. */
export function TradeArrow() {
  return (
    <ArrowLink href="/#contact" tone="light">
      {OFFER.cta}
    </ArrowLink>
  );
}

export function Crumb({ name }: { name: string }) {
  return (
    <>
      <Link href="/industries" className="underline decoration-white/40 underline-offset-4 hover:decoration-white">
        Industries
      </Link>
      {" / "}
      {name}
    </>
  );
}

// Since 30 Nov the close offers a workflow walkthrough (CONTACT_LINE in
// src/lib/offer-copy.ts), not a ranking comparison, so the trade pages no longer need the
// small COVERAGE_LINE note that limited the comparison to scanned markets.
export function TradeClose({ sources, read }: { sources: Source[]; read?: string }) {
  return (
    <>
      <section className="mx-auto w-full max-w-[76rem] px-5 pb-14 pt-12 md:px-6 md:pt-16">
        <Sources items={sources} read={read} />
      </section>
      <GetInTouch />
    </>
  );
}

/**
 * Where a typical job gets stuck in this kind of business, and what AI can take on at each
 * step (30 Nov 2026 repositioning). It sits right under each trade page's hero. The steps
 * are our own reasoning about a typical shop, so the page says so, and they describe what
 * AI can do at a step, not work we've delivered.
 */
export function WorkflowMap({ slug, noun }: { slug: string; noun: string }) {
  const industry = industryBySlug(slug);
  if (!industry) throw new Error(`No industry called ${slug}`);
  return (
    <Section id="workflow">
      <div className="max-w-3xl">
        <Eyebrow>Where the work gets stuck</Eyebrow>
        <H2 className="mt-3">How a job usually moves through {noun}.</H2>
        <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">
          Your business moves only as fast as its slowest step. Here is where that step usually hides, and what AI can take on there. We redraw the map
          for your business before we build anything, because yours won&apos;t match this exactly.
        </p>
      </div>
      <ol className="mt-12 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
        {industry.workflow.map((step, i) => (
          <li key={step.step} className="grid grid-cols-1 gap-x-10 gap-y-3 py-7 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <h3 className="flex items-baseline gap-3 text-[1.25rem] font-extrabold leading-snug tracking-[-0.025em] text-[var(--color-ink)]">
              <span className="brand-text-gradient font-[family-name:var(--font-display)] text-[2rem] leading-none">{i + 1}</span>
              {step.step}
            </h3>
            <p className="leading-relaxed text-[var(--color-ink-soft)]">
              <span className="block text-sm font-bold text-[var(--color-ink)]">Where it gets stuck</span>
              {step.stuck}
            </p>
            <p className="leading-relaxed text-[var(--color-ink-soft)]">
              <span className="block text-sm font-bold text-[var(--color-brand)]">What AI can take on</span>
              {step.ai}
            </p>
          </li>
        ))}
      </ol>
      {industry.workflowNote && <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[var(--color-ink-soft)]">{industry.workflowNote}</p>}
    </Section>
  );
}
