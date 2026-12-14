import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudies } from "@/components/case-studies";
import { Flywheel } from "@/components/flywheel";
import { JsonLd } from "@/components/json-ld";
import { ArrowLink, Eyebrow, Findings, GetInTouch, H2, H3, PageHero, Section, Sources, citer, type Source } from "@/components/page-parts";
import { caseStudiesFor } from "@/lib/case-studies";
import { cn } from "@/lib/cn";
import { INDUSTRIES } from "@/lib/industries";
import { SEO_REVIEWS } from "@/lib/menu";
import {
  ADOPTION_BASIS,
  ECOMMERCE_BASIS,
  EMAIL,
  ENGAGEMENT,
  HOW_WE_DO_IT,
  HOW_WE_DO_IT_HEADING,
  LABEL,
  POSITIONING,
  QUIZ,
  THESIS_SOURCES,
  TIME_TRACKING,
  WHAT_WE_DO_HERO,
} from "@/lib/offer-copy";

export const metadata: Metadata = {
  title: "What We Do and How It Works",
  description: `Devize is an ${LABEL} for service-based businesses. ${POSITIONING}`,
  alternates: { canonical: "/what-we-do" },
};

// In the order the page first cites them (the numbers near the bottom). Read 30 November 2026.
// 1 Dec 2026 (Blake): the investors section came off.
const SOURCES: Source[] = [THESIS_SOURCES.ecommerce, THESIS_SOURCES.ecommerce1999, THESIS_SOURCES.aiUse, THESIS_SOURCES.mckinsey];
const cite = citer(SOURCES);

/**
 * Rewritten 30 Nov 2026 for the AI transformation positioning. DRAFT: for Blake to confirm. It feeds both the list and the FAQPage JSON-LD.
 * Bold pass 30 Nov 2026 (DRAFT, for Blake): every answer sharpened, and two questions added that
 * an owner weighing this asks first (why now, and why this isn't another tool). The cancel
 * answer is unchanged: it states the terms.
 */
const QUESTIONS: { q: string; a: string; sources?: Source[] }[] = [
  {
    q: "Why now, and not next year?",
    // 1 Dec 2026: the same first mover as the home page's Why now, in work every trade has.
    a: "Because somebody in your market will be first to put the calls, scheduling, follow-ups and paperwork on systems and take on more work without adding a hire. Every month you wait is a month you compete with that by hand. And the sooner the measuring starts, the sooner you know what to take off your plate first.",
  },
  {
    q: "Is this about replacing my staff?",
    a: "No. It's about not having to hire every time the work grows. We take the repetitive part of each job off your people: the retyping, the reminders, the \"are you open?\" calls. The team you already have spends its day on the work that needs a person.",
  },
  {
    q: "I've tried AI tools. Why would this be different?",
    a: "Because we don't start from a tool. We start from your hours: where they go, and which step is holding the rest back. Then we build for that step, measure it before and after, and keep running it. A tool picked from a demo has none of that.",
  },
  {
    q: "Where would AI actually fit in my business?",
    a: "Wherever your hours pile up. For a service business that tends to be the front office and the paperwork: answering and routing calls, intake, quotes, scheduling, follow-up, and the data entry in between. Which step goes first depends on what it would return in your business, and that's why we measure before we build anything.",
  },
  {
    q: "Why not automate everything at once?",
    // 1 Dec 2026 (Blake): the one rule is what a step returns (time, revenue, better work) against
    // what it costs; the slowest-step answer said other automation "changed nothing", which the
    // promise doesn't hold.
    a: "Because every build has to earn its place. We rank what's worth automating by what it returns, in time back, more revenue or better work, against what it costs. Then we build one step at a time and check each against the numbers before the next. Do it all at once and you pay for steps that return little, with no way to tell which ones worked.",
  },
  {
    q: "Do I have to change the software I use?",
    a: "Usually not. We start from the tools you already run and connect AI to them, so your people keep working where they work today. If something you use can't do the job, we'll tell you, and tell you why.",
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
 *
 * 30 Nov 2026 (Blake): one engagement (diagnose, implement, manage) instead of a list of
 * services, and case studies in place of the specifics. The seven service pages still exist
 * at their addresses, but nothing on the site links to them.
 */
export default function WhatWeDoPage() {
  return (
    <>
      <PageHero title={WHAT_WE_DO_HERO.title} subhead={WHAT_WE_DO_HERO.subhead} />

      <Section id="engagement">
        {/* Old links into the services list that used to be on this page land here. */}
        <OldAnchor id="your-plan" />
        <OldAnchor id="menu" />
        <OldAnchor id="tiers" />
        <OldAnchor id="tier-1" />
        <OldAnchor id="ads" />
        <OldAnchor id="google-ads" />
        <OldAnchor id="add-ons" />
        <div className="max-w-3xl">
          <Eyebrow>{ENGAGEMENT.eyebrow}</Eyebrow>
          <H2 className="mt-3">{ENGAGEMENT.head}</H2>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">{ENGAGEMENT.intro}</p>
        </div>
        <ol className="mt-12 grid grid-cols-1 gap-y-10 md:grid-cols-3">
          {ENGAGEMENT.parts.map((part, i) => (
            <li key={part.title} className={cn("min-w-0 md:px-8", i === 0 ? "md:pl-0" : "md:border-l md:border-[var(--color-border)]", i === ENGAGEMENT.parts.length - 1 && "md:pr-0")}>
              <span className="brand-text-gradient font-[family-name:var(--font-display)] text-[2.5rem] leading-none">{i + 1}</span>
              <H3 className="mt-3 md:text-[2rem]">{part.title}</H3>
              <p className="mt-3 text-lg leading-relaxed text-[var(--color-ink-soft)]">{part.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="how-we-do-it" tint>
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
        {/* Copy pass 30 Nov 2026 (DRAFT, for Blake): the quiz is the first step, so it follows the method. */}
        <ArrowLink href={QUIZ.href} className="mt-12">
          {QUIZ.cta}
        </ArrowLink>
      </Section>

      <Section id="how-we-work">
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

      {/* Hidden until src/lib/case-studies.ts has one. */}
      <CaseStudies tint />

      {/* Straight after a white section the questions need no top padding of their own. */}
      <Section id="questions" narrow className={caseStudiesFor().length > 0 ? undefined : "pt-0 md:pt-0"}>
        <OldAnchor id="open-to" />
        <OldAnchor id="if-you-leave" />
        {/* Bold pass 30 Nov 2026 (DRAFT, for Blake). */}
        <H2>Fair questions, straight answers.</H2>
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
          How work usually moves through yours:{" "}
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

      {/* 1 Dec 2026 (Blake): the investors section (Kutcher, the Y Combinator requests) came off.
          Old links to #investors land on the numbers. */}
      <Section id="measured" band>
        <OldAnchor id="investors" />
        <Findings
          eyebrow="Why now"
          title="AI is this decade's e-commerce. Most businesses haven't moved yet."
          // Bold pass 30 Nov 2026 (DRAFT, for Blake): the `detail` lines end on what each figure
          // means for the reader. The figures and their basis are unchanged.
          items={[
            { count: "17.9%", title: "of US retail sales were online in Q3 2026.", detail: "Up from under 1% in late 1999. What looked like a side channel became nearly a fifth of all retail. Service businesses are next." },
            { count: "1 in 5", title: "US businesses use AI today.", detail: "Between 17% and 20% from December 2025 to May 2026. Four in five haven't started yet. That's the window." },
            // 1 Dec 2026: back as part of the set, without McKinsey's "nearly 9 in 10 used AI".
            { count: "Only 37%", title: "of companies in a 2026 survey say AI has added anything to profit.", detail: "In McKinsey's 2026 survey only about 6% said it made a significant difference. Buying AI is easy. Putting it where it pays back is the whole job." },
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
