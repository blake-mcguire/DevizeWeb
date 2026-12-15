import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudies } from "@/components/case-studies";
import { Flywheel } from "@/components/flywheel";
import { JsonLd } from "@/components/json-ld";
import { ArrowLink, Eyebrow, FaqList, Findings, GetInTouch, H2, H3, HeroActions, PageHero, Section, Sources, citer, type Source } from "@/components/page-parts";
import { Button } from "@/components/ui/button";
import { caseStudiesFor } from "@/lib/case-studies";
import { cn } from "@/lib/cn";
import { INDUSTRIES } from "@/lib/industries";
import {
  ADOPTION_BASIS,
  ECOMMERCE_BASIS,
  EMAIL,
  ENGAGEMENT,
  HOW_WE_DO_IT,
  HOW_WE_DO_IT_HEADING,
  QUIZ,
  SITE_DESCRIPTION,
  ADVISORY_FAQ,
  OFFER,
  SPRINT_TEASER,
  THESIS_SOURCES,
  WHAT_WE_DO_HERO,
} from "@/lib/offer-copy";

export const metadata: Metadata = {
  title: "What We Do and How It Works",
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/what-we-do" },
};

// In the order the page first cites them (the numbers near the bottom). Read 30 November 2026.
// 1 Dec 2026 (Blake): the investors section came off.
const SOURCES: Source[] = [THESIS_SOURCES.ecommerce, THESIS_SOURCES.ecommerce1999, THESIS_SOURCES.aiUse, THESIS_SOURCES.mckinsey];
const cite = citer(SOURCES);

/**
 * 15 Dec 2026: questions about AI implementation in general (ADVISORY_FAQ in
 * src/lib/offer-copy.ts); the Sprint's own FAQ is on /ai-profit-sprint. It feeds both the list
 * and the FAQPage JSON-LD.
 */
const QUESTIONS: { q: string; a: string }[] = ADVISORY_FAQ;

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
      <PageHero title={WHAT_WE_DO_HERO.title} subhead={WHAT_WE_DO_HERO.subhead}>
        <HeroActions />
      </PageHero>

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

      {/* 15 Dec 2026 (Blake): the flagship has its own page; here it's the way in. Old links to
          #how-we-work and #what-you-get land here. */}
      <Section id="start">
        <OldAnchor id="how-we-work" />
        <OldAnchor id="what-you-get" />
        <div className="on-navy grid grid-cols-1 gap-10 bg-[var(--color-navy)] px-6 py-10 md:px-12 md:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="min-w-0">
            <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-lilac)]">{SPRINT_TEASER.eyebrow}</p>
            <H2 className="mt-3">{SPRINT_TEASER.head}</H2>
            <p className="mt-5 text-lg leading-relaxed text-white/90">{SPRINT_TEASER.body}</p>
            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
              <Button href="/#contact" variant="white" size="lg" className="self-start">
                {OFFER.cta}
              </Button>
              <ArrowLink href="/ai-profit-sprint" tone="light">
                See everything in the Sprint
              </ArrowLink>
            </div>
          </div>
          <ol className="min-w-0 divide-y divide-white/15 border-y border-white/15">
            {SPRINT_TEASER.timeline.map((t) => (
              <li key={t.when} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 py-5">
                <span className="font-[family-name:var(--font-display)] text-[1.5rem] leading-tight text-[var(--color-lilac)]">{t.when}</span>
                <span className="leading-relaxed text-white/85">{t.what}</span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Hidden until src/lib/case-studies.ts has one. */}
      <CaseStudies tint />

      {/* Straight after a white section the questions need no top padding of their own. */}
      <Section id="questions" narrow className={caseStudiesFor().length > 0 ? undefined : "pt-0 md:pt-0"}>
        <OldAnchor id="open-to" />
        <OldAnchor id="if-you-leave" />
        {/* Bold pass 30 Nov 2026 (DRAFT, for Blake). */}
        <H2>Fair questions, straight answers.</H2>
        <FaqList items={QUESTIONS} className="mt-9" />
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
            { count: "17.9%", title: "of US retail sales were online in Q3 2026.", detail: "Up from under 1% in late 1999. What looked like a side channel became nearly a fifth of all retail. Every other kind of business is next." },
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
