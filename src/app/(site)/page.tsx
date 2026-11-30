import type { Metadata } from "next";
import Image from "next/image";
import { AuditRequest } from "@/components/audit-request";
import { Flywheel } from "@/components/flywheel";
import { IndustryCarousel } from "@/components/industry-carousel";
import { InvestorQuotes } from "@/components/investors";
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

// In the order the page first cites them. The Y Combinator list lives on /what-we-do.
const SOURCES = [THESIS_SOURCES.aiUse, THESIS_SOURCES.mckinsey, THESIS_SOURCES.ecommerce, THESIS_SOURCES.ecommerce1999, THESIS_SOURCES.kutcher, THESIS_SOURCES.soundVentures];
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
const STAGE_SHORT: Record<string, string> = {
  Measure: "For two weeks we track where every hour goes, by person and by task, from a daily check-in and the tools you already use.",
  Map: "We lay those hours over how a job moves through your business. The constraint is where hours pile up and work waits.",
  Roadmap: "We rank every opportunity on the hours it frees against what it costs, and hand you the order: first, next, and skip.",
  Build: "We build one step at a time, connected to your tools, with a before number and a target for each.",
  Repeat: "The tracking keeps running. When a step's hours come down, whatever takes the most time now is next.",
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
          <div className="min-w-0">
            <Eyebrow>{PAIN.eyebrow}</Eyebrow>
            <H2 className="mt-3">{PAIN.head}</H2>
          </div>
          <div className="min-w-0">
            <DotList className="text-lg" items={[...PAIN.items]} />
            <p className="mt-8 text-lg font-bold leading-relaxed text-[var(--color-ink)]">{PAIN.turn}</p>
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
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
          <Flywheel className="order-2 min-w-0 lg:order-1" />
          <div className="order-1 min-w-0 lg:order-2">
            <Eyebrow>How we do it</Eyebrow>
            <H2 className="mt-3">Skip the noise. Fix the one step that matters.</H2>
            <ol className="mt-9 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {STAGES.map((stage, i) => (
                <li key={stage.title} className="py-5">
                  <h3 className="text-[1.25rem] font-extrabold tracking-[-0.025em] text-[var(--color-ink)]">
                    {i + 1}. {stage.title} <span className="ml-1 text-[0.9375rem] font-bold tracking-[-0.01em] text-[var(--color-brand)]">{stage.sub}</span>
                  </h3>
                  <p className="mt-1.5 leading-relaxed text-[var(--color-ink-soft)]">{stage.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-10">
              <ArrowLink href="/industries/hvac#workflow">See a sample workflow map</ArrowLink>
              <ArrowLink href="/what-we-do#how-we-work">How we track the time</ArrowLink>
            </div>
          </div>
        </div>
      </Section>

      <Section id="people" tint>
        <div className="max-w-3xl">
          <Eyebrow>Who you&apos;ll work with</Eyebrow>
          <H2 className="mt-3">You talk to the people who map the work.</H2>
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
          More about us
        </ArrowLink>
      </Section>

      <Section id="why-now">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="min-w-0">
            <Eyebrow>Why now</Eyebrow>
            <H2 className="mt-3">{THESIS_LINE}</H2>
            <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">
              Service businesses have always grown the same way: more work meant more people. AI breaks that link. {ECOMMERCE_TAILWIND.body}
              {cite(THESIS_SOURCES.ecommerce, THESIS_SOURCES.ecommerce1999)}
            </p>
          </div>
          <div className="min-w-0 lg:border-l lg:border-[var(--color-border)] lg:pl-16">
            <h3 className="text-[1.25rem] font-extrabold leading-snug tracking-[-0.025em] text-[var(--color-ink)]">Investors are saying it out loud, and funding it.</h3>
            <InvestorQuotes cite={cite} />
            <ArrowLink href="/what-we-do#investors" className="mt-8">
              What Y Combinator has asked founders to build
            </ArrowLink>
          </div>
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
          <H2 className="mt-3">Where the work piles up in your business.</H2>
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
              <p className="mt-6 text-white/90">
                Not ready to talk yet?{" "}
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
