import type { Metadata } from "next";
import Image from "next/image";
import { AuditRequest } from "@/components/audit-request";
import { CaseStudies } from "@/components/case-studies";
import { HowItWorks } from "@/components/how-it-works";
import { IndustryCarousel } from "@/components/industry-carousel";
import { JsonLd } from "@/components/json-ld";
import { ArrowLink, Container, DotList, Eyebrow, GET_IN_TOUCH, H2, NumberBand, Section, Sources, citer } from "@/components/page-parts";
import { photoSrc } from "@/components/people";
import Hero from "@/components/sections/hero";
import { INDUSTRIES } from "@/lib/industries";
import {
  ADOPTION_BASIS,
  ADOPTION_COUNTS,
  ECOMMERCE_TAILWIND,
  EMAIL,
  FOUNDER,
  HOW_WE_DO_IT,
  LABEL,
  NOISE,
  NOTHING_TO_FIX,
  OFFER,
  PAIN,
  PEOPLE,
  PEOPLE_SHORT,
  POSITIONING,
  QUIZ,
  THESIS_LINE,
  THESIS_SOURCES,
} from "@/lib/offer-copy";

export const metadata: Metadata = {
  description: `Devize is an ${LABEL} for service-based businesses. ${POSITIONING}`,
  alternates: { canonical: "/" },
};

// In the order the page first cites them. 1 Dec 2026 (Blake): the investors came off.
const SOURCES = [THESIS_SOURCES.aiUse, THESIS_SOURCES.mckinsey, THESIS_SOURCES.ecommerce, THESIS_SOURCES.ecommerce1999];
const cite = citer(SOURCES);

const SITE_URL = "https://www.devize.ai";
const ORG_ID = `${SITE_URL}/#organization`;

// The brand's facts live on the home page so the prospect pages under /a/ carry
// none of the marketing structured data. No review, rating, client count or
// award field: Devize has none.
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Devize",
  url: SITE_URL,
  logo: `${SITE_URL}/devize-logo.svg`,
  description: `Devize is an ${LABEL} for service-based businesses. ${POSITIONING}`,
  email: EMAIL,
  // TODO(Blake): no street or zip until you confirm the address should be public
  // (see the note in site-footer.tsx).
  address: {
    "@type": "PostalAddress",
    addressLocality: "Willis",
    addressRegion: "TX",
    addressCountry: "US",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: EMAIL,
    availableLanguage: "English",
  },
  areaServed: { "@type": "Country", name: "United States" },
  founder: { "@type": "Person", name: FOUNDER.name },
  knowsAbout: ["AI transformation", "Business process automation", "Workflow mapping", "Theory of constraints"],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Devize",
  url: SITE_URL,
  publisher: { "@id": ORG_ID },
};

const CARDS = INDUSTRIES.map((i) => ({
  href: `/industries/${i.slug}`,
  slug: i.slug,
  name: i.name,
  hook: i.hook,
  line: i.line,
}));

// The three stages cut down for the home page. The full text prints on /what-we-do.
// Bold pass 30 Nov 2026 (DRAFT, for Blake): each one ends on what the owner gets from it.
const STAGE_SHORT: Record<string, string> = {
  Measure: "For two weeks we track every hour in the business, by person and by task. A quick daily check-in and the timestamps in your own tools do the work.",
  // 1 Dec 2026 (Blake): the promise (time back, more revenue, better work), not "the constraint".
  Map: "We lay those hours over how work moves from first call to paid invoice. You see where the time goes and where work sits waiting.",
  Roadmap: "Every step we could automate gets ranked by what it returns, in time, revenue or better work, against what it costs. You get the order: first, next, and not worth touching.",
  Build: "We build one step at a time, inside the tools you already use. Each starts with a before number and a target, so you can see whether it worked.",
  Repeat: "The tracking keeps running. Once a step delivers, whatever would return the most now is next, so each new hold-up gets found before it turns into another hire.",
};
const STAGES = HOW_WE_DO_IT.map((s) => ({ title: s.title, sub: s.sub, body: STAGE_SHORT[s.title] ?? s.body }));

const PEOPLE_CARDS = PEOPLE_SHORT.map((p) => {
  const person = PEOPLE.find((x) => x.name === p.name);
  return { ...p, role: person?.role ?? "", initials: person?.initials ?? "", src: person ? photoSrc(person.photoFile) : null };
});

/**
 * Copy review, 30 Nov 2026 (against morningside.ai and acquisition.com). Order: hero with the
 * named offer, the owner's week, the numbers (few see a return from AI), one process, who
 * you'd work with, why now (one line of thesis and one quote; the Y Combinator list is on
 * /what-we-do), who it's built for, the risk reversal, then the offer. Every outside number
 * prints with its basis and source. Nothing here claims a client or a result; the proof
 * rule is in src/lib/menu.ts.
 */
export default function Home() {
  return (
    <>
      <Hero />

      <Section id="the-week">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          {/* Wide screens (Blake, 30 Nov 2026): the headline stays on screen while the right
              column scrolls, until it reaches the last line ("We build those systems…"). The
              cell stretches to the right column's height and the sticky block can't leave it.
              top-28 clears the sticky site header. */}
          <div className="min-w-0">
            <div className="lg:sticky lg:top-28">
              <Eyebrow>{PAIN.eyebrow}</Eyebrow>
              <H2 className="mt-3">
                {PAIN.head.before}
                {/* The slant leans into the next word; the padding gives the space back. */}
                <em className="pr-[0.1em] font-extrabold italic">{PAIN.head.em}</em>
                {PAIN.head.after}
              </H2>
            </div>
          </div>
          <div className="min-w-0">
            <p className="mb-5 text-lg font-bold leading-relaxed text-[var(--color-ink)]">{PAIN.lead}</p>
            <DotList className="text-lg" items={[...PAIN.items]} />
            <div className="mt-8 border-t border-[var(--color-border)] pt-8">
              <p className="text-lg font-bold leading-relaxed text-[var(--color-ink)]">{PAIN.recognition}</p>
              <p className="mt-4 text-lg leading-relaxed text-[var(--color-ink-soft)]">{PAIN.flip}</p>
              <p className="mt-6 font-[family-name:var(--font-display)] text-[1.625rem] leading-[1.15] text-[var(--color-brand)] md:text-[1.875rem]">
                {THESIS_LINE}
              </p>
              <p className="mt-6 text-lg font-bold leading-relaxed text-[var(--color-ink)]">{PAIN.close}</p>
            </div>
          </div>
        </div>
      </Section>

      <section aria-labelledby="counted" className="on-navy slant bg-[var(--color-navy)]">
        <Container className="py-10 md:py-14">
          <h2 id="counted" className="max-w-3xl font-[family-name:var(--font-display)] text-[2.125rem] leading-[1.06] text-white md:text-[3rem]">
            {NOISE.head}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{NOISE.body}</p>
          <NumberBand
            className="mt-12 md:mt-16"
            items={ADOPTION_COUNTS}
            basis={
              <>
                {ADOPTION_BASIS}
                {cite(THESIS_SOURCES.aiUse, THESIS_SOURCES.mckinsey)}
              </>
            }
          />
        </Container>
      </section>

      <Section id="how-it-works">
        {/* Wide screens (Blake, 30 Nov 2026): pins while the steps come in and the wheel turns to
            each one; src/components/how-it-works.tsx. Phones get the plain list. */}
        <HowItWorks
          stages={STAGES}
          heading={
            <>
              <Eyebrow>How we do it</Eyebrow>
              {/* Bold pass 30 Nov 2026 (DRAFT, for Blake): the method in one line, measuring first.
                  1 Dec 2026: "pays back most" covers all three returns (time, revenue, better work). */}
              <H2 className="mt-3 lg:text-[2.375rem] lg:[@media(max-height:860px)]:text-[2rem]">Measure first. Automate what pays back most. Then do it again.</H2>
            </>
          }
          links={
            // Copy pass 30 Nov 2026 (DRAFT, for Blake): the quiz link here, so the reader who has
            // just seen the method can act on it without scrolling to the form.
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-x-10 sm:gap-y-4 lg:mt-5 lg:gap-x-8 lg:gap-y-2">
              <ArrowLink href={QUIZ.href}>{QUIZ.cta}</ArrowLink>
              <ArrowLink href="/industries/hvac#workflow">See a sample workflow map</ArrowLink>
              <ArrowLink href="/what-we-do#how-we-work">How we track the time</ArrowLink>
            </div>
          }
        />
      </Section>

      {/* The proof right after the method (Blake, 30 Nov 2026). Hidden until
          src/lib/case-studies.ts has one; it follows a white section, so no top padding. */}
      <CaseStudies className="pt-0 md:pt-0" />

      <Section id="people" tint>
        <div className="max-w-3xl">
          <Eyebrow>Who you&apos;ll work with</Eyebrow>
          {/* Bold pass 30 Nov 2026 (DRAFT, for Blake): two people, so no sales team and no hand-off is simply true. */}
          <H2 className="mt-3">No sales team, no hand-off. You talk to the people mapping your business.</H2>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
          {PEOPLE_CARDS.map((p) => (
            <li key={p.name} className="flex min-w-0 gap-5">
              {p.src ? (
                <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full bg-[var(--color-panel)]">
                  <Image src={p.src} alt="" fill sizes="5rem" className="object-cover" />
                </span>
              ) : (
                <span aria-hidden="true" className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-[var(--color-panel)] font-bold text-white">
                  {p.initials}
                </span>
              )}
              <div className="min-w-0">
                <p className="text-[1.25rem] font-extrabold leading-snug tracking-[-0.025em] text-[var(--color-ink)]">{p.name}</p>
                <p className="text-sm font-bold text-[var(--color-brand)]">{p.role}</p>
                <p className="mt-2 leading-relaxed text-[var(--color-ink-soft)]">{p.line}</p>
              </div>
            </li>
          ))}
        </ul>
        <ArrowLink href="/about" className="mt-10">
          Meet Blake and Conner
        </ArrowLink>
      </Section>

      <Section id="why-now">
        {/* 1 Dec 2026 (Blake): the investors' column (Kutcher, the Y Combinator link) came off. */}
        <div className="max-w-3xl">
          <Eyebrow>Why now</Eyebrow>
          <H2 className="mt-3">{ECOMMERCE_TAILWIND.title}</H2>
          {/* The figure keeps its footnote right beside it; the reasoning follows. DRAFT: for Blake to confirm. */}
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">
            {ECOMMERCE_TAILWIND.body}
            {cite(THESIS_SOURCES.ecommerce, THESIS_SOURCES.ecommerce1999)}
          </p>
          <p className="mt-4 text-lg leading-relaxed text-[var(--color-ink-soft)]">{ECOMMERCE_TAILWIND.next}</p>
        </div>
        <div className="mt-12">
          <Sources items={SOURCES} read="30 November 2026" />
        </div>
      </Section>

      {/* "Who it's built for", not "who we work with": copy_evidence and clickhere.md both
          say to write "built for", because "worked with" can imply past clients. */}
      <Section id="industries" tint>
        <div className="max-w-3xl">
          <Eyebrow>Who it&apos;s built for</Eyebrow>
          {/* Bold pass 30 Nov 2026 (DRAFT, for Blake): a heading that asks the reader to act, and one line on what each page shows. */}
          <H2 className="mt-3">Find your trade. See where the hours go.</H2>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">
            {"Every kind of service business loses time in its own places. Each page follows a job from the first call to the paid invoice, and shows what AI can take off your people at every step."}
          </p>
        </div>
        <div className="mt-12">
          <IndustryCarousel cards={CARDS} />
        </div>
      </Section>

      {/* Old links to #menu and #tiers on the home page keep landing here. slant-top: the lower edge is
          square, because the dark contact section comes right after it and a slant would
          leave a wedge of white between the two. The wrapper puts the lilac of the section
          above behind the slanted top, where the white page used to show as a wedge. */}
      <div className="bg-[var(--color-surface-raised)]">
        <section id="menu" className="on-navy slant-top scroll-mt-24 bg-[var(--color-navy)]">
          <span id="tiers" aria-hidden="true" className="block scroll-mt-24" />
          <Container className="py-10 text-center md:py-14">
            <H2 className="mx-auto max-w-3xl">{NOTHING_TO_FIX.head}</H2>
            <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-white/90 md:text-xl">{NOTHING_TO_FIX.body}</p>
          </Container>
        </section>
      </div>

      {/* The one place the form lives. Every call to action on the site lands here. No
          scroll-mt: the page's own scroll-padding already clears the sticky header, and more
          would land the reader on the tail of the section above. -mt-px: the section above
          ends on a part pixel, and without the overlap a pale line shows at the join. */}
      <section id="contact" className="cta-diagonal on-navy -mt-px">
        <Container className="py-16 md:py-24">
          <div className="mx-auto max-w-2xl">
            <H2>{OFFER.cta}.</H2>
            <p className="mt-5 leading-relaxed text-white/90 md:text-xl">{GET_IN_TOUCH}</p>
            <div className="mt-9 md:mt-10">
              {/* slotId "audit": the form keeps its old anchor, so any #audit link still out there lands on it. */}
              <AuditRequest slotId="audit" source="contact" />
              {/* Bold pass 30 Nov 2026 (DRAFT, for Blake): the Map is a call, so the fallback offers the quiz in its place. */}
              <p className="mt-6 text-white/90">
                Not ready for a call?{" "}
                <a href={QUIZ.href} className="font-bold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                  {QUIZ.cta}
                </a>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>

      <JsonLd data={[organizationSchema, websiteSchema]} />
    </>
  );
}
