import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { Container, Eyebrow, FaqList, H2, H3, HeroActions, PageHero, Section } from "@/components/page-parts";
import { Button } from "@/components/ui/button";
import { breadcrumbSchema } from "@/lib/blog/schema";
import { DIFFERENCE, NOTHING_TO_FIX, PROBLEM, SPRINT_CTA, SPRINT_FAQ, SPRINT_HERO, SPRINT_LIMITED, SPRINT_STEPS, WHAT_YOU_GET, WHO_FOR } from "@/lib/offer-copy";

/**
 * The flagship offer on its own page (Blake, 15 Dec 2026: the main pages are AI implementation
 * advisory, and the Sprint "can absolutely be the outcome of the funnel"). Every section is his
 * AI Profit Sprint website copy (10 Dec 2026), word for word and in his order. The words live in
 * src/lib/offer-copy.ts.
 */

export const metadata: Metadata = {
  title: "The AI Profit Sprint",
  description: SPRINT_HERO.subhead,
  alternates: { canonical: "/ai-profit-sprint" },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: SPRINT_FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function SprintPage() {
  return (
    <>
      <PageHero
        eyebrow={<span className="text-[var(--color-lilac)]">{SPRINT_HERO.eyebrow}</span>}
        title={
          <>
            {SPRINT_HERO.title} <span className="block text-[var(--color-lilac)]">{SPRINT_HERO.accent}</span>
          </>
        }
        subhead={SPRINT_HERO.subhead}
      >
        <HeroActions />
        <p className="mt-6 max-w-2xl text-[0.9375rem] leading-relaxed text-white/75">{SPRINT_HERO.trust}</p>
      </PageHero>

      <Section id="the-problem">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div className="min-w-0">
            <Eyebrow>{PROBLEM.eyebrow}</Eyebrow>
            <H2 className="mt-3">{PROBLEM.head}</H2>
          </div>
          <div className="min-w-0 space-y-5 text-lg leading-relaxed text-[var(--color-ink-soft)] lg:pt-9">
            {PROBLEM.body.map((p, i) => (
              <p key={i} className={i === PROBLEM.body.length - 1 ? "font-bold text-[var(--color-ink)]" : undefined}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </Section>

      <Section id="difference" tint>
        <div className="max-w-3xl">
          <Eyebrow>{DIFFERENCE.eyebrow}</Eyebrow>
          <H2 className="mt-3">{DIFFERENCE.head}</H2>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {DIFFERENCE.columns.map((c) => (
            <li key={c.title} className="min-w-0 border-t-[3px] border-[var(--color-brand)] pt-5">
              <h3 className="text-[1.25rem] font-extrabold leading-snug tracking-[-0.025em] text-[var(--color-ink)]">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-[var(--color-ink-soft)]">{c.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-12 max-w-3xl font-[family-name:var(--font-display)] text-[1.5rem] leading-[1.2] text-[var(--color-brand)] md:text-[1.75rem]">{DIFFERENCE.why}</p>
      </Section>

      <Section id="how-it-works">
        <H2 className="max-w-3xl">{SPRINT_STEPS.head}</H2>
        <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SPRINT_STEPS.steps.map((step) => (
            <li key={step.label} className="min-w-0 rounded-lg border border-[var(--color-border)] bg-white p-6">
              <span className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-brand)]">{step.label}</span>
              <h3 className="mt-2 text-[1.25rem] font-extrabold leading-snug tracking-[-0.025em] text-[var(--color-ink)]">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-[var(--color-ink-soft)]">{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-3xl text-lg font-bold leading-relaxed text-[var(--color-ink)]">{SPRINT_STEPS.then}</p>
      </Section>

      <Section id="what-you-get" tint>
        <div className="max-w-3xl">
          <Eyebrow>{WHAT_YOU_GET.eyebrow}</Eyebrow>
          <H2 className="mt-3">{WHAT_YOU_GET.head}</H2>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">{WHAT_YOU_GET.intro}</p>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {WHAT_YOU_GET.core.map((item) => (
            <li key={item.title} className="min-w-0 border-t-[3px] border-[var(--color-brand)] pt-5">
              <h3 className="text-[1.1875rem] font-extrabold leading-snug tracking-[-0.025em] text-[var(--color-ink)]">{item.title}</h3>
              <p className="mt-2.5 leading-relaxed text-[var(--color-ink-soft)]">{item.body}</p>
            </li>
          ))}
        </ul>
        <h3 className="mt-16 text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-brand)]">{WHAT_YOU_GET.bonusesHead}</h3>
        <ul className="mt-6 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {WHAT_YOU_GET.bonuses.map((item) => (
            <li key={item.title} className="min-w-0 border-t border-[var(--color-border)] pt-5">
              <h4 className="text-[1.125rem] font-extrabold leading-snug tracking-[-0.02em] text-[var(--color-ink)]">{item.title}</h4>
              <p className="mt-2 leading-relaxed text-[var(--color-ink-soft)]">{item.body}</p>
            </li>
          ))}
        </ul>
        <dl className="on-navy mt-14 grid grid-cols-1 gap-6 bg-[var(--color-navy)] px-6 py-8 md:grid-cols-[auto_minmax(0,1fr)] md:gap-x-16 md:px-10">
          {WHAT_YOU_GET.fee.map((f) => (
            <div key={f.label} className="min-w-0">
              <dt className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-lilac)]">{f.label}</dt>
              <dd className="mt-2 font-[family-name:var(--font-display)] text-[1.75rem] leading-tight text-white md:text-[2rem]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <section id="guarantee" className="on-navy slant bg-[var(--color-navy)]">
        <Container className="py-12 text-center md:py-16">
          <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-lilac)]">{NOTHING_TO_FIX.eyebrow}</p>
          <H2 className="mx-auto mt-3 max-w-3xl">{NOTHING_TO_FIX.head}</H2>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-white/90 md:text-xl">{NOTHING_TO_FIX.body}</p>
          <p className="mx-auto mt-5 max-w-2xl font-bold leading-relaxed text-white md:text-xl">{NOTHING_TO_FIX.close}</p>
        </Container>
      </section>

      <Section id="who-its-for">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
          <div className="min-w-0">
            <H2>{WHO_FOR.head}</H2>
            <p className="mt-6 font-bold text-[var(--color-ink)]">This is for you if:</p>
            <ul className="mt-3 space-y-2.5 text-lg text-[var(--color-ink-soft)]">
              {WHO_FOR.yes.map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden="true" className="font-bold text-[var(--color-brand)]">✓</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 md:pt-[4.5rem]">
            <p className="font-bold text-[var(--color-ink)]">This isn&apos;t for you if:</p>
            <ul className="mt-3 space-y-2.5 text-lg text-[var(--color-ink-soft)]">
              {WHO_FOR.no.map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden="true" className="font-bold text-[var(--color-ink-muted)]">✕</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="availability" tint>
        <div className="max-w-3xl">
          <H3 className="md:text-[2rem]">{SPRINT_LIMITED.head}</H3>
          <p className="mt-4 text-lg leading-relaxed text-[var(--color-ink-soft)]">{SPRINT_LIMITED.body}</p>
          {/* Blake: rotate this line each quarter. */}
          <p className="mt-4 text-lg font-bold leading-relaxed text-[var(--color-ink)]">{SPRINT_LIMITED.seasonal}</p>
        </div>
      </Section>

      <Section id="questions" narrow>
        <H2>Questions about the Sprint</H2>
        <FaqList items={SPRINT_FAQ} className="mt-9" />
      </Section>

      <section aria-label={SPRINT_CTA.button} className="bg-white">
        <Container className="pb-16 md:pb-24">
          <div className="on-navy bg-[var(--color-panel)] px-6 py-10 md:px-12 md:py-14">
            <H2 className="max-w-3xl">{SPRINT_CTA.head}</H2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/90">{SPRINT_CTA.line}</p>
            <Button href="/#contact" variant="white" size="lg" className="mt-8">
              {SPRINT_CTA.button}
            </Button>
            <p className="mt-5 text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-lilac)]">{SPRINT_CTA.under}</p>
          </div>
        </Container>
      </section>

      <JsonLd
        data={[
          FAQ_SCHEMA,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "The AI Profit Sprint", path: "/ai-profit-sprint" },
          ]),
        ]}
      />
    </>
  );
}
