import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { Container, Eyebrow, FaqList, H2, HeroImage, Section } from "@/components/page-parts";
import { Button } from "@/components/ui/button";
import VslPlayer from "@/components/vsl-player";
import { breadcrumbSchema } from "@/lib/blog/schema";
import {
  DIFFERENCE,
  NOTHING_TO_FIX,
  SPRINT_CTA,
  SPRINT_FAQ,
  SPRINT_HERO,
  SPRINT_LIMITED,
  SPRINT_NAME,
  SPRINT_NO_TIME,
  SPRINT_PROOF,
  SPRINT_STEPS,
  SPRINT_STORY,
  SPRINT_SYMPTOMS,
  SPRINT_SYSTEMS,
  WHAT_YOU_GET,
  WHO_FOR,
} from "@/lib/offer-copy";
import { CTA } from "@/lib/site";
import { SPRINT_VSL } from "@/lib/vsl";

/**
 * The flagship offer on its own page (Blake, 15 Dec 2026: the main pages are AI implementation
 * advisory, and the Sprint "can absolutely be the outcome of the funnel").
 *
 * Later on 15 Dec 2026 Blake set its order from a proven offer page: the revenue band and the goal,
 * the video, one button, the owner's story, typical symptoms, the four systems, the checklist of
 * what's covered, the proof and the cap, then the "no time" objection. The rest of his Sprint copy
 * (10 Dec 2026, word for word) follows: how it works, the difference, the guarantee, who it's for,
 * the questions and the close. The words live in src/lib/offer-copy.ts.
 *
 * Every call button goes to CTA.bookingUrl, the contact section on the home page until Blake has a
 * booking tool; changing it there changes every button here.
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

function BookButton({ className }: { className?: string }) {
  return (
    <Button href={CTA.bookingUrl} native variant="primary" size="lg" className={className}>
      {SPRINT_CTA.button}
    </Button>
  );
}

/**
 * The video under the goal. Until SPRINT_VSL has a source, local and preview builds show a labelled
 * empty frame, so the layout can be reviewed, and production leaves the space out.
 */
function SprintVideo() {
  if (SPRINT_VSL.src) {
    return (
      <div className="mx-auto mt-10 max-w-3xl">
        <VslPlayer vsl={{ ...SPRINT_VSL, src: SPRINT_VSL.src }} playLabel="Play the video" />
      </div>
    );
  }
  if (process.env.VERCEL_ENV === "production") return null;
  return (
    <div className="mx-auto mt-10 flex aspect-[16/9] max-w-3xl flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-white/35 bg-white/5 px-6">
      <span aria-hidden="true" className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15">
        <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-white/80">
          <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" />
        </svg>
      </span>
      <p className="text-sm font-bold text-white">The video goes here.</p>
      <p className="max-w-sm text-sm text-white/70">Set SPRINT_VSL.src in src/lib/vsl.ts. Production leaves this space out until then.</p>
    </div>
  );
}

function Check() {
  return (
    <span aria-hidden="true" className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand)]">
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
  );
}

function Checklist({ items, Title }: { items: readonly { title: string; body: string }[]; Title: "h3" | "h4" }) {
  return (
    <ul className="grid grid-cols-1 gap-x-12 gap-y-7 md:grid-cols-2">
      {items.map((item) => (
        <li key={item.title} className="flex min-w-0 gap-4">
          <Check />
          <div className="min-w-0">
            <Title className="text-[1.125rem] font-extrabold leading-snug tracking-[-0.02em] text-[var(--color-ink)]">{item.title}</Title>
            <p className="mt-1.5 leading-relaxed text-[var(--color-ink-soft)]">{item.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function SprintPage() {
  return (
    <>
      {/* The band and the goal, the video, one button, then the owner's story. */}
      <section className="relative isolate overflow-hidden bg-[var(--color-navy)]">
        <HeroImage src="/hero-bg.jpg" />
        {/* HeroImage darkens the left, for left-set words. These are centred, so the whole image goes darker. */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#120739]/55" />
        <Container className="pb-16 pt-12 text-center md:pb-24 md:pt-20">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-white/80">{SPRINT_NAME}</p>
          <p className="mt-5 font-[family-name:var(--font-display)] text-[1.625rem] leading-tight text-[var(--color-lilac)] md:text-[2.25rem]">
            {SPRINT_HERO.eyebrow}
          </p>
          <h1 className="reveal mx-auto mt-3 max-w-4xl font-[family-name:var(--font-display)] text-[2.5rem] leading-[1.05] text-white md:text-[4rem] md:leading-[1.03]">
            {SPRINT_HERO.title} <span className="block">{SPRINT_HERO.accent}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-[1.1875rem] font-bold leading-snug tracking-[-0.02em] text-white [text-wrap:pretty] md:mt-8 md:text-[1.375rem]">
            {SPRINT_HERO.subhead}
          </p>
          <SprintVideo />
          <Button href={CTA.bookingUrl} native variant="white" size="lg" className="mt-10">
            {SPRINT_CTA.button}
          </Button>
          <p className="mx-auto mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-white/75">{SPRINT_HERO.trust}</p>
          <p className="mx-auto mt-12 max-w-2xl border-t border-white/20 pt-10 text-left text-lg leading-relaxed text-white/90 [text-wrap:pretty] md:text-center md:text-xl">
            {SPRINT_STORY}
          </p>
        </Container>
      </section>

      <Section id="symptoms">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>{SPRINT_SYMPTOMS.eyebrow}</Eyebrow>
            <H2 className="mt-3">{SPRINT_SYMPTOMS.head}</H2>
          </div>
          <div className="min-w-0">
            <ul className="border-l-[3px] border-[var(--color-brand)]">
              {SPRINT_SYMPTOMS.items.map((line) => (
                <li key={line} className="border-b border-[var(--color-border)] py-4 pl-6 text-lg leading-relaxed text-[var(--color-ink-soft)] last:border-b-0">
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-lg font-bold leading-relaxed text-[var(--color-ink)]">{SPRINT_SYMPTOMS.meaning}</p>
          </div>
        </div>
      </Section>

      <Section id="four-systems" tint>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>{SPRINT_SYSTEMS.eyebrow}</Eyebrow>
            <H2 className="mt-3">{SPRINT_SYSTEMS.head}</H2>
            <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">{SPRINT_SYSTEMS.line}</p>
          </div>
          <ol className="min-w-0 space-y-5">
            {SPRINT_SYSTEMS.systems.map((s, i) => (
              <li key={s.label} className="rounded-lg border border-[var(--color-border)] bg-white p-6 md:p-7">
                <span aria-hidden="true" className="font-[family-name:var(--font-display)] text-[2rem] leading-none text-[var(--color-brand)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-sm font-bold uppercase tracking-[0.1em] text-[var(--color-ink)]">{s.label}</h3>
                <p className="mt-2 leading-relaxed text-[var(--color-ink-soft)]">{s.story}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="what-you-get">
        <div className="max-w-3xl">
          <Eyebrow>{WHAT_YOU_GET.eyebrow}</Eyebrow>
          <H2 className="mt-3">{WHAT_YOU_GET.head}</H2>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">{WHAT_YOU_GET.intro}</p>
        </div>
        <div className="mt-12">
          <Checklist items={WHAT_YOU_GET.core} Title="h3" />
        </div>
        <h3 className="mt-16 text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-brand)]">{WHAT_YOU_GET.bonusesHead}</h3>
        <div className="mt-7">
          <Checklist items={WHAT_YOU_GET.bonuses} Title="h4" />
        </div>
        <dl className="on-navy mt-14 grid grid-cols-1 gap-6 bg-[var(--color-navy)] px-6 py-8 md:grid-cols-[auto_minmax(0,1fr)] md:gap-x-16 md:px-10">
          {WHAT_YOU_GET.fee.map((f) => (
            <div key={f.label} className="min-w-0">
              <dt className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-lilac)]">{f.label}</dt>
              <dd className="mt-2 font-[family-name:var(--font-display)] text-[1.75rem] leading-tight text-white md:text-[2rem]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="availability" tint>
        <div className="mx-auto max-w-3xl text-center">
          <H2>{SPRINT_PROOF.head}</H2>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)] md:text-xl">{SPRINT_PROOF.body}</p>
          <p className="mt-10 font-[family-name:var(--font-display)] text-[1.5rem] leading-[1.2] text-[var(--color-brand)] md:text-[1.75rem]">{SPRINT_PROOF.cap}</p>
          <p className="mt-4 text-lg leading-relaxed text-[var(--color-ink-soft)]">{SPRINT_LIMITED.body}</p>
          {/* Blake: rotate this line each quarter. */}
          <p className="mt-4 text-lg font-bold leading-relaxed text-[var(--color-ink)]">{SPRINT_LIMITED.seasonal}</p>
        </div>
      </Section>

      <Section id="no-time">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div className="min-w-0">
            <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-brand)]">{SPRINT_NO_TIME.eyebrow}</p>
            <H2 className="mt-3">{SPRINT_NO_TIME.head}</H2>
          </div>
          <div className="min-w-0 space-y-5 text-lg leading-relaxed text-[var(--color-ink-soft)] lg:pt-9">
            {SPRINT_NO_TIME.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="pt-3">
              <BookButton />
            </div>
          </div>
        </div>
      </Section>

      <Section id="how-it-works" tint>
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

      <Section id="difference">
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

      <section id="guarantee" className="on-navy slant scroll-mt-24 bg-[var(--color-navy)]">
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

      <Section id="questions" tint narrow>
        <H2>Questions about the Sprint</H2>
        <FaqList items={SPRINT_FAQ} className="mt-9" />
      </Section>

      <section aria-label={SPRINT_CTA.button} className="bg-white">
        <Container className="py-16 md:py-24">
          <div className="on-navy bg-[var(--color-panel)] px-6 py-10 md:px-12 md:py-14">
            <H2 className="max-w-3xl">{SPRINT_CTA.head}</H2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/90">{SPRINT_CTA.line}</p>
            <Button href={CTA.bookingUrl} native variant="white" size="lg" className="mt-8">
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
