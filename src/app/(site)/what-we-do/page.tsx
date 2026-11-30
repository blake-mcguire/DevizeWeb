import type { Metadata } from "next";
import Link from "next/link";
import { Flywheel } from "@/components/flywheel";
import { InvestorQuotes, YcRequests } from "@/components/investors";
import { JsonLd } from "@/components/json-ld";
import { Eyebrow, Findings, GetInTouch, H2, H3, PageHero, Section, Sources, citer, type Source } from "@/components/page-parts";
import { cn } from "@/lib/cn";
import { INDUSTRIES } from "@/lib/industries";
import { SEO_REVIEWS } from "@/lib/menu";
import {
  ADOPTION_BASIS,
  ECOMMERCE_BASIS,
  EMAIL,
  HOW_WE_DO_IT,
  HOW_WE_DO_IT_HEADING,
  LABEL,
  POSITIONING,
  THESIS_SOURCES,
  TIME_TRACKING,
  WHAT_WE_DO_HEADER,
} from "@/lib/offer-copy";
import { SERVICE_PAGES, STAGES } from "@/lib/services";

export const metadata: Metadata = {
  title: "What We Do and How It Works",
  description: `Devize is an ${LABEL} for service-based businesses. ${POSITIONING}`,
  alternates: { canonical: "/what-we-do" },
};

// In the order the page first cites them (the numbers near the bottom). Read 30 November 2026.
const SOURCES: Source[] = [THESIS_SOURCES.kutcher, THESIS_SOURCES.soundVentures, THESIS_SOURCES.yc, THESIS_SOURCES.ecommerce, THESIS_SOURCES.ecommerce1999, THESIS_SOURCES.aiUse, THESIS_SOURCES.mckinsey];
const cite = citer(SOURCES);

/** Rewritten 30 Nov 2026 for the AI transformation positioning. DRAFT: for Blake to confirm. It feeds both the list and the FAQPage JSON-LD. */
const QUESTIONS: { q: string; a: string; sources?: Source[] }[] = [
  {
    q: "Is this about replacing my staff?",
    a: "No. It's about not having to hire every time the work grows. We take the repetitive part of a job off your people, so the team you have can handle more of the work that needs a person.",
  },
  {
    q: "Where does AI actually fit in a service business?",
    a: "Usually in the front office and the paperwork: answering and routing calls, intake, quotes, scheduling, follow-up, and the data entry between them. Where it goes first depends on where your work gets stuck, which is why we map it before we build anything.",
  },
  {
    q: "Why not automate everything at once?",
    a: "Because a business moves only as fast as its slowest step. Speed up any other step and the work just piles up in front of the bottleneck. We fix the constraint, measure, and then go after the next one.",
  },
  {
    q: "Do I have to change the software I use?",
    a: "Usually not. We start from the tools you already run and connect AI to them. If something you use can't do the job, we'll say so and explain why.",
  },
  {
    q: "What happens if I cancel?",
    a: `${SEO_REVIEWS.term} Tell us by email, and the service ends with the month you've paid for. We hand over every file before we remove our access. The full wording is in the Service Terms.`,
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: QUESTIONS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

/** Links from the old /services page keep landing somewhere sensible. A server redirect can't see a #fragment, and the browser carries it across. */
function OldAnchor({ id }: { id: string }) {
  return <span id={id} aria-hidden="true" className="block scroll-mt-24" />;
}

/**
 * Blake, 2026-11-05: his header, nothing under it, then his three sections word for word.
 * The words live in src/lib/offer-copy.ts, with what has to be true before launch beside
 * them. The steps start right under the header because the space under a lone headline
 * needs something close below it. Then how we work, what can be part of a plan and the
 * questions owners ask, all moved here when /services went (Blake, 5 Nov: "WE are strategic
 * marketing partners not order and go marketers"). No price prints here or on the seven
 * pages. src/lib/menu.ts is the private list. Then what we've measured and the small close.
 */
export default function WhatWeDoPage() {
  return (
    <>
      <PageHero title={WHAT_WE_DO_HEADER} />

      <Section id="how-we-do-it">
        <H2>{HOW_WE_DO_IT_HEADING}</H2>
        <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <ol className="min-w-0 divide-y divide-[var(--color-border)]">
            {HOW_WE_DO_IT.map((stage, i) => (
              <li key={stage.title} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 py-8 first:pt-0 last:pb-0 md:grid-cols-[3.5rem_minmax(0,1fr)] md:items-start">
                <span className="brand-text-gradient font-[family-name:var(--font-display)] text-[2.5rem] leading-none md:row-span-2 md:text-[3rem]">{i + 1}</span>
                <H3 className="md:text-[2rem]">{stage.title}</H3>
                <p className="col-span-2 mt-3 text-lg leading-relaxed text-[var(--color-ink-soft)] md:col-span-1 md:col-start-2">{stage.body}</p>
              </li>
            ))}
          </ol>
          <div className="min-w-0 lg:sticky lg:top-28">
            <Flywheel />
          </div>
        </div>
      </Section>

      <Section id="how-we-work" tint>
        <div className="max-w-3xl">
          <Eyebrow>{TIME_TRACKING.eyebrow}</Eyebrow>
          <H2 className="mt-3">{TIME_TRACKING.head}</H2>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">{TIME_TRACKING.intro}</p>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-y-9 md:grid-cols-3">
          {TIME_TRACKING.parts.map((part, i) => (
            <li key={part.title} className={cn("min-w-0", i === 0 ? "md:pr-6 lg:pr-8" : "md:border-l md:border-[var(--color-border)] md:px-6 lg:px-8")}>
              <h3 className="text-[1.25rem] font-extrabold leading-snug tracking-[-0.025em] text-[var(--color-ink)]">{part.title}</h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-[var(--color-ink-soft)]">{part.body}</p>
            </li>
          ))}
        </ul>
        <figure className="mt-14 overflow-hidden rounded-lg border border-[var(--color-border)] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[32rem] text-left text-[0.95rem]">
              <thead className="bg-[var(--color-panel)] text-white">
                <tr>
                  <th scope="col" className="px-5 py-3 font-bold">Task</th>
                  <th scope="col" className="px-5 py-3 font-bold">Who</th>
                  <th scope="col" className="px-5 py-3 text-right font-bold">Hours/week before</th>
                  <th scope="col" className="px-5 py-3 text-right font-bold">After step 1</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {TIME_TRACKING.example.rows.map((row) => (
                  <tr key={row.task} className={"next" in row && row.next ? "bg-[var(--color-surface-raised)]" : undefined}>
                    <th scope="row" className="px-5 py-3 font-bold text-[var(--color-ink)]">
                      {row.task}
                      {"next" in row && row.next && <span className="ml-2 rounded-full bg-[var(--color-brand)] px-2 py-0.5 text-xs font-bold text-white">Next step</span>}
                    </th>
                    <td className="px-5 py-3 text-[var(--color-ink-soft)]">{row.who}</td>
                    <td className="px-5 py-3 text-right tabular-nums text-[var(--color-ink-soft)]">{row.before}</td>
                    <td className="px-5 py-3 text-right font-bold tabular-nums text-[var(--color-ink)]">{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption className="border-t border-[var(--color-border)] px-5 py-4 text-sm leading-relaxed text-[var(--color-ink-soft)]">
            <span className="font-bold text-[var(--color-ink)]">{TIME_TRACKING.example.note}</span> {TIME_TRACKING.example.caption}
          </figcaption>
        </figure>
      </Section>

      <Section id="your-plan">
        <OldAnchor id="menu" />
        <OldAnchor id="tiers" />
        <OldAnchor id="tier-1" />
        <OldAnchor id="ads" />
        <OldAnchor id="google-ads" />
        <OldAnchor id="add-ons" />
        <H2>Where we often start: the front office.</H2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[var(--color-ink-soft)]">
          For many service businesses the first constraint is how new work comes in: getting found, answering, booking and following up. These are the pieces we can put to work there.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-y-10 md:grid-cols-3">
          {STAGES.map((stage, i) => (
            <div key={stage} className={cn("min-w-0 md:px-8", i === 0 ? "md:pl-0" : "md:border-l md:border-[var(--color-border)]", i === STAGES.length - 1 && "md:pr-0")}>
              <H3>{stage}</H3>
              <ul className="mt-5 space-y-3">
                {SERVICE_PAGES.filter((page) => page.stage === stage).map((page) => (
                  <li key={page.slug} id={page.anchor} className="scroll-mt-24">
                    <Link href={`/services/${page.slug}`} className="font-bold leading-snug text-[var(--color-brand)] underline decoration-[var(--color-brand)]/30 underline-offset-4 hover:decoration-[var(--color-brand)]">
                      {page.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="questions" narrow className="pt-0 md:pt-0">
        <OldAnchor id="open-to" />
        <OldAnchor id="if-you-leave" />
        <H2>Questions you&apos;ll probably have.</H2>
        <div className="mt-9 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {QUESTIONS.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden">
                <span className="text-[1.125rem] font-bold leading-snug text-[var(--color-ink)]">{item.q}</span>
                <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[var(--color-brand)] text-[var(--color-brand)] transition-transform group-open:rotate-45">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 leading-relaxed text-[var(--color-ink-soft)]">
                {item.a}
                {item.sources && cite(...item.sources)}
              </p>
            </details>
          ))}
        </div>
        <p className="mt-8 leading-relaxed text-[var(--color-ink-soft)]">
          Your business has its own rules:{" "}
          {INDUSTRIES.map((i, n) => (
            <span key={i.slug}>
              <Link href={`/industries/${i.slug}`} className="underline decoration-[var(--color-ink)]/25 underline-offset-4 hover:decoration-[var(--color-ink)]">{i.name}</Link>
              {n < INDUSTRIES.length - 1 ? ", " : "."}
            </span>
          ))}{" "}
          If yours isn&apos;t listed, email{" "}
          <a href={`mailto:${EMAIL}`} className="underline decoration-[var(--color-ink)]/25 underline-offset-4 hover:decoration-[var(--color-ink)]">{EMAIL}</a>.
        </p>
        <div className="mt-10">
        </div>
      </Section>

      <Section id="investors">
        <div className="max-w-3xl">
          <Eyebrow>Who else sees it</Eyebrow>
          <H2 className="mt-3">Investors are saying it out loud, and funding it.</H2>
          <InvestorQuotes cite={cite} />
          <YcRequests cite={cite} />
        </div>
      </Section>

      <Section id="measured" band>
        <Findings
          eyebrow="Why now"
          title="AI is this decade's e-commerce. Most businesses haven't moved yet."
          items={[
            { count: "17.9%", title: "of US retail sales were online in Q3 2026.", detail: "Up from under 1% in late 1999. A side channel became the way nearly a fifth of retail gets done." },
            { count: "1 in 5", title: "US businesses use AI today.", detail: "Between 17% and 20% from December 2025 to May 2026. The other four in five aren't using it yet." },
            { count: "Only 37%", title: "of companies in McKinsey's 2026 survey say AI has added anything to profit.", detail: "In McKinsey's 2026 survey nearly 9 in 10 used AI, and only about 6% said it made a significant difference. Using it isn't the hard part. Putting it where it pays is." },
          ]}
          basis={
            <>
              {ECOMMERCE_BASIS} {ADOPTION_BASIS}
              {cite(THESIS_SOURCES.ecommerce, THESIS_SOURCES.ecommerce1999, THESIS_SOURCES.aiUse, THESIS_SOURCES.mckinsey)}
            </>
          }
        />
        <div className="mt-10">
          <Sources items={SOURCES} read="30 November 2026" />
        </div>
      </Section>

      {/* The free audit had a block on /services until 5 Nov. Old links to it land on the strip. */}
      <OldAnchor id="free-audit" />
      <GetInTouch className="pt-14 md:pt-20" />

      <JsonLd data={FAQ_SCHEMA} />
    </>
  );
}
