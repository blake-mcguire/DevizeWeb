import type { Metadata } from "next";
import { AuditRequest } from "@/components/audit-request";
import { GuaranteeCard } from "@/components/guarantee-card";
import { JsonLd } from "@/components/json-ld";
import { EDGE, Tile } from "@/components/nodes";
import { Container, Eyebrow, FaqList, H2, HeroImage, Section } from "@/components/page-parts";
import { RunsOnItsOwn } from "@/components/runs-on-its-own";
import { ScratchedBooks } from "@/components/scratched-books";
import { ReportShelf } from "@/components/sprint-reports";
import { SprintRoadmap } from "@/components/sprint-roadmap";
import { Button } from "@/components/ui/button";
import VslPlayer from "@/components/vsl-player";
import { cn } from "@/lib/cn";
import { breadcrumbSchema } from "@/lib/blog/schema";
import {
  RUNS_ON_ITS_OWN,
  SPRINT_CAP,
  SPRINT_CTA,
  SPRINT_FAQ,
  SPRINT_HERO,
  SPRINT_LIMITED,
  SPRINT_NAME,
  SPRINT_NO_TIME,
  SPRINT_PROOF,
  SPRINT_STORY,
  SPRINT_SYMPTOMS,
  SPRINT_SYSTEMS,
  WHAT_YOU_GET,
  WHAT_YOU_GET_PICTURES,
  WHO_FOR,
} from "@/lib/offer-copy";
import { SPRINT_TIMELINE } from "@/lib/sprint-timeline";
import { SPRINT_VSL } from "@/lib/vsl";

/**
 * The flagship offer on its own page (Blake, 15 Dec 2026: the main pages are AI implementation
 * advisory, and the Sprint "can absolutely be the outcome of the funnel").
 *
 * Later on 15 Dec 2026 Blake set its order from a proven offer page: the revenue band and the goal,
 * the video, one button, the owner's story, typical symptoms, the four systems, the checklist of
 * what's covered, the proof and the cap, then the "no time" objection. The rest of his Sprint copy
 * (10 Dec 2026, in plain words) follows: the guarantee, who it's for, the questions
 * and the close. The words live in src/lib/offer-copy.ts.
 *
 * On 16 Dec 2026 his sprint timeline spec came in as its own section, the Sprint step by step, right
 * after the four systems and before what's covered. It took the place of the four "how it works"
 * step cards that came after "no time". Its words live in src/lib/sprint-timeline.ts.
 *
 * 17 Dec 2026 (blind review, at Blake's word: "make the other changes they suggested"), every call button here, the header's
 * included, goes to the booking box at the foot of this page (BOOK), so nobody leaves the page to book. It was the home
 * page's contact section, with its own pitch. The box is the site's one contact box (AuditRequest), an email link.
 * TODO(Blake): when you pick a booking tool, this box has to change too. CTA.bookingUrl in src/lib/site.ts only moves
 * the blog posts' button; AuditRequest doesn't read it.
 */
const BOOK = SPRINT_CTA.href.slice(SPRINT_CTA.href.indexOf("#"));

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
    <Button href={BOOK} native variant="primary" size="lg" className={className}>
      {SPRINT_CTA.button}
    </Button>
  );
}

/**
 * The video's width. On phones, portrait screens and very short windows it is the column's, up to 36rem. In landscape
 * windows at least 48rem wide and 33.5rem tall the hero fills the window, and the video takes the height left after the
 * words and the button: its box is a size container, so the video is as wide as that height allows at 16:9 (SPRINT_VSL
 * is held to 16:9 in its type for this), up to 60rem.
 */
const VIDEO_BOX = "mx-auto w-full max-w-xl [@media(min-width:48rem)_and_(orientation:landscape)_and_(min-height:33.5rem)]:w-[min(100cqw,calc(100cqh*16/9),60rem)] [@media(min-width:48rem)_and_(orientation:landscape)_and_(min-height:33.5rem)]:max-w-none";

/**
 * The video under the goal. Until SPRINT_VSL has a source, local and preview builds show a labelled
 * empty frame, so the layout can be reviewed, and production leaves the space out.
 */
function SprintVideo() {
  if (SPRINT_VSL.src) {
    return (
      <div className={VIDEO_BOX}>
        <VslPlayer vsl={{ ...SPRINT_VSL, src: SPRINT_VSL.src }} playLabel="Play the video" />
      </div>
    );
  }
  if (process.env.VERCEL_ENV === "production") return null;
  return (
    <div className={cn(VIDEO_BOX, "flex aspect-[16/9] flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border-2 border-dashed border-white/35 bg-white/5 px-6")}>
      <span aria-hidden="true" className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15">
        <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-white/80">
          <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" />
        </svg>
      </span>
      <p className="text-sm font-bold text-white">The video goes here.</p>
      <p className="max-w-sm text-sm text-[var(--color-on-dark-soft)]">Set SPRINT_VSL.src in src/lib/vsl.ts. Production leaves this space out until then.</p>
    </div>
  );
}

/**
 * "What you get" as one printed sheet (Blake, 17 Dec 2026: "It should also you read as pamphlet with smaller text
 * and one line, Having 2 side by side checkboxes visually devalues each value proposition."): one column of gains,
 * one line each in smaller type behind a check, split by thin rules, and the fee at the foot of the sheet like the
 * total on a price sheet. Each line fits one row on a laptop (tests/what-you-get.test.mjs holds it to 95
 * characters), and the heading and every line fit one laptop window (1280x600); on a tablet or phone they wrap.
 */
function OfferSheet() {
  return (
    <div className="print-keep mx-auto w-full max-w-[54rem] overflow-hidden rounded-2xl xl:max-w-none border border-[var(--color-border)] bg-paper shadow-[0_32px_64px_-44px_rgb(var(--c-shade)/0.5)]">
      <div className="px-6 pt-8 pb-5 text-center md:px-14 md:pt-7 md:pb-5 xl:px-9">
        <Eyebrow>{WHAT_YOU_GET.eyebrow}</Eyebrow>
        <h2 className="mt-3 font-[family-name:var(--font-display)] text-[1.875rem] leading-[1.08] text-[var(--color-ink)] [text-wrap:balance] md:text-[2.5rem] xl:text-[2.125rem]">
          {WHAT_YOU_GET.head}
        </h2>
      </div>
      <ul className="divide-y divide-[var(--color-border)] border-t border-[var(--color-border)] px-6 pb-3 md:px-14 md:pb-1 xl:px-9">
        {WHAT_YOU_GET.gains.map((gain) => (
          <li key={gain} className="flex min-w-0 items-start gap-3 py-3 md:py-2">
            <span aria-hidden="true" className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand)]">
              <svg viewBox="0 0 24 24" className="h-3 w-3 fill-none stroke-white" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <p className="min-w-0 text-[0.9375rem] font-medium leading-snug text-[var(--color-ink)] xl:text-[0.875rem]">{gain}</p>
          </li>
        ))}
      </ul>
      <div className="on-navy bg-[var(--color-navy)] px-6 py-6 md:px-14 xl:px-9">
        <dl className="grid grid-cols-1 gap-4 md:grid-cols-[auto_minmax(0,1fr)] md:gap-x-14 xl:gap-x-10">
          {WHAT_YOU_GET.fee.map((f) => (
            <div key={f.label} className="min-w-0">
              <dt className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--color-lilac)]">{f.label}</dt>
              <dd className="mt-1.5 font-[family-name:var(--font-display)] text-[1.25rem] leading-snug text-white md:text-[1.375rem]">{f.value}</dd>
            </div>
          ))}
        </dl>
        {/* 17 Dec 2026 (blind review, at Blake's word: "make the other changes they suggested"): "One month, not years" from the Devize difference, and
            the money terms that were only in the FAQ. */}
        <p className="mt-5 border-t border-white/15 pt-4 font-bold leading-snug text-white">{WHAT_YOU_GET.compare}</p>
        <p className="mt-2 text-[0.875rem] leading-relaxed text-white/75">{WHAT_YOU_GET.terms}</p>
      </div>
    </div>
  );
}

/**
 * The cap as one large number, read with the line beside it (Blake, 17 Dec 2026: "It doesnt need the little 12345
 * thingy. Just a large 5", then "5 -- Monthly sprint slots a month, so that your business gets the proper attention
 * it deserves"). It is a limit, never a count of open spots, so it stays true whatever the month looks like.
 * Screen readers read it, then the line: "5. Sprint slots a month, ...".
 */
function CapNumber() {
  return (
    <p className="font-[family-name:var(--font-display)] text-[6rem] leading-[0.8] text-[var(--color-ink)] md:text-[8rem]">
      {SPRINT_CAP}
    </p>
  );
}

export default function SprintPage() {
  // The same rule SprintVideo follows: a production build without a video leaves the space out, and then the
  // band centres its words and button in the window instead of giving a video the height left.
  const video = Boolean(SPRINT_VSL.src) || process.env.VERCEL_ENV !== "production";
  return (
    <>
      {/*
        The band and the goal, the video and one button, in one column, filling the first window (Blake, 17 Dec 2026:
        "The hero for the offer page should have everything in 1 frame, you have to scroll slightly to see the whole
        image", then, of a two-column try, "It should still be vertical", and "The hero should occupy the entirety of
        the screen upon clicking"). The band is the window under the 36px top bar and the header (81px from lg, 69px
        below: 7.3125rem and 6.5625rem). In landscape windows at least 48rem wide and 33.5rem tall,
        with a video, it is exactly that tall and the video takes the height left after the words and the button, so the
        video grows with the window. There the type is tight up to 50rem of window height and grows smoothly to full size
        by about 59rem (--t, 0 to 1rem), so the video never shrinks as the window gets taller, and the headline is never
        smaller than the section headings below. From lg the headline is one line, to leave the video room (Blake: "Keep
        one line"). Otherwise (phones, portrait screens, very short windows, or no video) the band is at least that
        tall, with everything centred in it, and a window too short for it scrolls rather than clipping. The owner's story follows in its own section, so the band ends with the
        window. Words centred (16 Dec 2026: "Yes, center them").
      */}
      <section className="relative isolate overflow-hidden bg-[var(--color-navy)]">
        <HeroImage />
        <Container
          className={cn(
            "flex min-h-[calc(100svh_-_var(--hdr))] flex-col items-center justify-center pb-8 pt-6 text-center [--hdr:6.5625rem] md:pb-10 md:pt-10 lg:[--hdr:7.3125rem] [@media(min-width:48rem)_and_(orientation:landscape)_and_(min-height:33.5rem)]:py-[calc(1.25rem_+_var(--t))] [@media(min-width:48rem)_and_(orientation:landscape)_and_(min-height:33.5rem)]:[--t:clamp(0rem,(100svh_-_50rem)/8.75,1rem)]",
            video && "[@media(min-width:48rem)_and_(orientation:landscape)_and_(min-height:33.5rem)]:h-[calc(100svh_-_var(--hdr))]"
          )}
        >
          <div className="w-full min-w-0 shrink-0">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[var(--color-on-dark-soft)]">{SPRINT_NAME}</p>
            <p className="mx-auto mt-2.5 max-w-2xl font-[family-name:var(--font-display)] text-[1.1875rem] leading-tight text-[var(--color-lilac)] [text-wrap:balance] md:mt-3 md:text-[1.5rem] lg:max-w-4xl [@media(min-width:48rem)_and_(orientation:landscape)_and_(min-height:33.5rem)]:mt-[calc(.5rem_+_var(--t)*.25)] [@media(min-width:48rem)_and_(orientation:landscape)_and_(min-height:33.5rem)]:text-[length:calc(1.3125rem_+_var(--t)*.1875)]">
              {SPRINT_HERO.eyebrow}
            </p>
            <h1 className="reveal mx-auto mt-2.5 max-w-4xl font-[family-name:var(--font-display)] text-[2.125rem] leading-[1.05] text-white [--h1:2.625rem] [text-wrap:balance] md:text-[3rem] md:leading-[1.03] lg:max-w-none lg:[--h1:3rem] [@media(min-width:48rem)_and_(orientation:landscape)_and_(min-height:33.5rem)]:mt-[calc(.5rem_+_var(--t)*.25)] [@media(min-width:48rem)_and_(orientation:landscape)_and_(min-height:33.5rem)]:text-[length:calc(var(--h1)_+_var(--t)*.5)]">
              {SPRINT_HERO.title} <span className="block lg:inline">{SPRINT_HERO.accent}</span>
            </h1>
            <p className="mx-auto mt-3 max-w-3xl text-[1rem] font-bold leading-snug tracking-[-0.02em] text-white [text-wrap:pretty] md:mt-5 md:text-[1.1875rem] [@media(min-width:48rem)_and_(orientation:landscape)_and_(min-height:33.5rem)]:mt-[calc(.625rem_+_var(--t)*.375)] [@media(min-width:48rem)_and_(orientation:landscape)_and_(min-height:33.5rem)]:text-[length:calc(1.0625rem_+_var(--t)*.125)]">
              {SPRINT_HERO.subhead}
            </p>
          </div>
          {video && (
            <div className="mt-6 flex w-full min-h-0 items-center justify-center md:mt-8 [@media(min-width:48rem)_and_(orientation:landscape)_and_(min-height:33.5rem)]:mt-[calc(1rem_+_var(--t)*.5)] [@media(min-width:48rem)_and_(orientation:landscape)_and_(min-height:33.5rem)]:flex-1 [@media(min-width:48rem)_and_(orientation:landscape)_and_(min-height:33.5rem)]:[container-type:size]">
              <SprintVideo />
            </div>
          )}
          <div className="mt-6 shrink-0 md:mt-8 [@media(min-width:48rem)_and_(orientation:landscape)_and_(min-height:33.5rem)]:mt-[calc(1rem_+_var(--t)*.5)]">
            <Button href={BOOK} native variant="white" size="lg">
              {SPRINT_CTA.button}
            </Button>
            <p className="mx-auto mt-3 max-w-xl text-[0.875rem] leading-relaxed text-[var(--color-on-dark-soft)] md:mt-4 md:text-[0.9375rem] lg:max-w-2xl [@media(min-width:48rem)_and_(orientation:landscape)_and_(min-height:33.5rem)]:mt-[calc(.5rem_+_var(--t)*.25)] [@media(min-width:48rem)_and_(orientation:landscape)_and_(min-height:33.5rem)]:text-[length:calc(.875rem_+_var(--t)*.0625)]">{SPRINT_HERO.trust}</p>
          </div>
        </Container>
      </section>

      {/* The owner's story, under the band. */}
      <section className="bg-[var(--color-surface-raised)]">
        <div className="mx-auto w-full max-w-3xl px-5 py-12 md:px-6 md:py-16">
          <p className="text-lg leading-relaxed text-[var(--color-ink-soft)] [text-wrap:pretty] md:text-center md:text-xl">{SPRINT_STORY}</p>
        </div>
      </section>

      <Section id="symptoms">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>{SPRINT_SYMPTOMS.eyebrow}</Eyebrow>
            <H2 className="mt-3">{SPRINT_SYMPTOMS.head}</H2>
          </div>
          <div className="min-w-0">
            {/* Each sign is a stuck node, wired down to the way out. */}
            <ul className="space-y-6">
              {SPRINT_SYMPTOMS.items.map((line) => (
                <li key={line} className={cn("relative flex items-center gap-4 rounded-[14px] bg-paper p-4 text-lg leading-relaxed text-[var(--color-ink)] md:p-5", EDGE.stuck)}>
                  <Tile icon="warn" tone="stuck" />
                  <span className="min-w-0">{line}</span>
                  <span aria-hidden="true" className="absolute left-[2.375rem] top-full mt-0.5 h-[1.375rem] w-[3px] bg-dz-stuck md:left-[2.625rem]" />
                </li>
              ))}
            </ul>
            <p className="on-navy mt-6 rounded-[14px] border-[3px] border-dz-go-field bg-dz-node p-6 text-lg font-bold leading-relaxed text-white md:p-7">{SPRINT_SYMPTOMS.reality}</p>
          </div>
        </div>
      </Section>

      <Section id="four-systems" tint>
        <div className="max-w-3xl">
          <Eyebrow>{SPRINT_SYSTEMS.eyebrow}</Eyebrow>
          <H2 className="mt-3">{SPRINT_SYSTEMS.head}</H2>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">{SPRINT_SYSTEMS.line}</p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,27rem)_minmax(0,1fr)] xl:gap-14">
          {/* 16 Dec 2026 (design plan, asset 2): one request running through the four systems on its own. It sits on
              the section's own background, plays on its own while on screen and, on wide screens, stays in view beside
              the cards. The heading moved above so the first card starts level with it. It is held in view only on
              screens tall enough to show all of it (it is about 30rem tall, held 7rem from the top).
              Blake, 16 Dec 2026: the four cards "should be small enough to all fit on screen at once", so each is
              compact, with its number on the label's line, and the four stand about as tall as the animation: about
              33rem, so they fit a laptop browser window (about 600px under the tabs and toolbars) under the header. */}
          <div className="min-w-0 lg:self-start [@media(min-width:64rem)_and_(min-height:40rem)]:sticky [@media(min-width:64rem)_and_(min-height:40rem)]:top-28">
            <RunsOnItsOwn labels={SPRINT_SYSTEMS.systems.map((s) => s.label)} copy={RUNS_ON_ITS_OWN} />
          </div>
          <ol className="min-w-0 space-y-2">
            {SPRINT_SYSTEMS.systems.map((s, i) => (
              <li
                key={s.label}
                data-system-card
                // Blake, 16 Dec: as its node lights, the card "should pop out and have some depth added". The animation
                // sets data-active; the lift waits 600ms so it lands with the node, and drops back at once.
                className="relative rounded-[14px] border-2 border-[var(--color-border)] bg-paper px-5 py-3 transition-[translate,scale,box-shadow,border-color] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none md:px-6 data-[active=true]:z-10 data-[active=true]:-translate-y-1.5 data-[active=true]:scale-[1.02] data-[active=true]:border-dz-go data-[active=true]:shadow-[0_28px_56px_-24px_rgb(var(--c-shade)/0.35),0_10px_20px_-10px_rgb(var(--c-shade)/0.18)] data-[active=true]:delay-[600ms]"
              >
                <div className="flex items-baseline gap-3">
                  <span aria-hidden="true" className="font-[family-name:var(--font-display)] text-[1.5rem] leading-none text-[var(--color-ink)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-sm font-bold uppercase tracking-[0.1em] text-[var(--color-ink)]">{s.label}</h3>
                </div>
                <p className="mt-1 text-[0.9375rem] leading-[1.5] text-[var(--color-ink-soft)]">{s.story}</p>
                {/* 17 Dec 2026 (blind review, at Blake's word: "make the other changes they suggested"): one example of a fix, the kind the roadmap's shortlist shows. */}
                <p className="mt-1.5 text-[0.875rem] font-bold text-[var(--color-success)]">Example fix: {s.fix}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* 16 Dec 2026: the Sprint as a project roadmap, from Blake's sprint timeline spec. Choosing a step shows what
          happens, what you get and what it asks of you, with an animation of it. It replaced the four step cards that
          were lower down (in git history) and the moving report pages planned for "What you get". */}
      <Section id="how-it-works">
        <div className="max-w-3xl">
          <Eyebrow>{SPRINT_TIMELINE.eyebrow}</Eyebrow>
          <H2 className="mt-3">{SPRINT_TIMELINE.head}</H2>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">{SPRINT_TIMELINE.subhead}</p>
        </div>
        {/* The spec's three totals, above the timeline. Each figure comes before its words, as it reads. */}
        <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-border)] md:grid-cols-3">
          {SPRINT_TIMELINE.totals.map((t) => (
            <li key={t.big} className="min-w-0 bg-paper px-6 py-5 md:px-7 md:py-6">
              <p className="font-[family-name:var(--font-display)] text-[1.875rem] leading-tight text-[var(--color-ink)] md:text-[2.125rem]">{t.big}</p>
              <p className="mt-2 leading-snug text-[var(--color-ink-soft)]">{t.label}</p>
            </li>
          ))}
        </ul>
        <SprintRoadmap className="mt-8 md:mt-10" />
        {/* "What you never have to do" came off here, 17 Dec 2026 (blind review, at Blake's word: "make the other changes they suggested"): the hero,
            the totals above and the guarantee say all three. */}
      </Section>

      {/* 17 Dec 2026 (Blake): the gains as one printed sheet, and to its right the reports the Sprint makes and the
          books with the cut costs struck out and the savings adding up. Side by side from 1280px; under it below. */}
      <Section id="what-you-get" tint>
        <div className="grid grid-cols-1 gap-12 xl:grid-cols-[minmax(0,1fr)_22rem] xl:items-start xl:gap-10">
          <OfferSheet />
          <div className="mx-auto grid w-full max-w-[54rem] grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8 xl:mx-0 xl:max-w-none xl:grid-cols-1 xl:gap-7">
            <ReportShelf head={WHAT_YOU_GET_PICTURES.reportsHead} reports={WHAT_YOU_GET_PICTURES.reports} />
            <ScratchedBooks className="md:max-xl:row-span-2" />
            {/* 17 Dec 2026 (blind review, at Blake's word: "make the other changes they suggested"): a way to book at
                each point a reader may decide, here right after the price. On wide screens it ends the column beside
                the sheet; below that it follows both. */}
            <div className="flex justify-center sm:col-span-2 md:col-span-1 md:self-end md:justify-start">
              <BookButton />
            </div>
          </div>
        </div>
      </Section>

      {/* The cap: one large SPRINT_CAP beside Blake's line. 23 Dec 2026 (Blake: "Remove the whos behind the sprint
          section for now"): the "Who's behind the Sprint" block above it (the $50M proof line and the founders'
          faces, SPRINT_FOUNDERS, SPRINT_PROOF.head and .body, PEOPLE) is off the page; its copy stays in offer-copy
          for when it comes back. */}
      <Section id="availability">
        <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-[auto_minmax(0,1fr)] md:gap-10">
          <CapNumber />
          <div className="min-w-0 max-w-3xl">
            <p className="font-[family-name:var(--font-display)] text-[1.5rem] leading-[1.2] text-[var(--color-ink)] md:text-[1.75rem]">{SPRINT_PROOF.cap}</p>
            <p className="mt-4 text-lg leading-relaxed text-[var(--color-ink-soft)]">{SPRINT_LIMITED.body}</p>
            {/* Blake: rotate this line each quarter. */}
            <p className="mt-4 text-lg font-bold leading-relaxed text-[var(--color-ink)]">{SPRINT_LIMITED.seasonal}</p>
            <BookButton className="mt-7" />
          </div>
        </div>
      </Section>

      <Section id="no-time" tint>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div className="min-w-0">
            <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-ink-soft)]">{SPRINT_NO_TIME.eyebrow}</p>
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

      {/* The Devize difference came off here, 17 Dec 2026 (blind review, at Blake's word: "make the other changes they suggested"): three of its
          four columns said again what the page says above. Its "One month, not years" is in the price box. */}


      {/* 16 Dec 2026 (design plan, asset 4): the guarantee as an offer card, with the reports you keep. */}
      <section id="guarantee" className="on-navy slant scroll-mt-24 bg-[var(--color-navy)]">
        <Container className="py-12 md:py-16">
          <GuaranteeCard />
          <div className="mt-8 flex justify-center md:mt-10">
            <Button href={BOOK} native variant="white" size="lg">
              {SPRINT_CTA.button}
            </Button>
          </div>
        </Container>
      </section>

      {/* 17 Dec 2026 (blind review, at Blake's word: "make the other changes they suggested"): the heading runs across, so the two lists start
          level (the second used to start higher than the first), and a button follows, where the right reader has
          just seen themselves in the list. */}
      <Section id="who-its-for">
        <H2 className="max-w-3xl">{WHO_FOR.head}</H2>
        <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
          <div className="min-w-0">
            <p className="font-bold text-[var(--color-ink)]">This is for you if:</p>
            <ul className="mt-3 space-y-2.5 text-lg text-[var(--color-ink-soft)]">
              {WHO_FOR.yes.map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden="true" className="font-bold text-[var(--color-success)]">✓</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0">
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
        <BookButton className="mt-10" />
      </Section>

      <Section id="questions" tint narrow>
        <H2>Questions about the Sprint</H2>
        <FaqList items={SPRINT_FAQ} className="mt-9" />
      </Section>

      {/* The close, with the booking box beside it: every call button on the page lands here (BOOK). 17 Dec 2026 (blind review, at Blake's word: "make the other changes they suggested"). */}
      <section aria-label={SPRINT_CTA.button} className="bg-paper">
        <Container className="py-16 md:py-24">
          <div className="on-navy grid grid-cols-1 items-center gap-10 bg-[var(--color-panel)] px-6 py-10 md:px-12 md:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-14">
            <div className="min-w-0">
              <H2 className="max-w-3xl">{SPRINT_CTA.head}</H2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/90">{SPRINT_CTA.line}</p>
              <p className="mt-5 text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-lilac)]">{SPRINT_CTA.under}</p>
            </div>
            <AuditRequest slotId={BOOK.slice(1)} source="contact" className="min-w-0" />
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
