import type { Metadata } from "next";
import Image from "next/image";
import { AuditRequest } from "@/components/audit-request";
import { CaseStudies } from "@/components/case-studies";
import { HowItWorks } from "@/components/how-it-works";
import { IndustryCarousel } from "@/components/industry-carousel";
import { JsonLd } from "@/components/json-ld";
import { ArrowLink, Container, Eyebrow, FaqList, GET_IN_TOUCH, H2, NumberBand, Section, Sources, citer } from "@/components/page-parts";
import { Button } from "@/components/ui/button";
import { photoSrc } from "@/components/people";
import Hero from "@/components/sections/hero";
import { StartPaths } from "@/components/sections/start-paths";
import { Stories } from "@/components/sections/stories";
import { INDUSTRIES } from "@/lib/industries";
import {
  ADOPTION_BASIS,
  ADOPTION_COUNTS,
  ECOMMERCE_TAILWIND,
  EMAIL,
  ENGAGEMENT,
  FINAL_CTA,
  FOUNDER,
  FOUNDER_LED,
  HOME_WHAT_WE_DO,
  HOW_WE_DO_IT,
  HOW_WE_DO_IT_HEADING,
  NOISE,
  NOTHING_TO_FIX,
  PEOPLE,
  PEOPLE_SHORT,
  OFFER,
  QUIZ,
  SITE_DESCRIPTION,
  SPRINT_TEASER,
  START_FAQ,
  THESIS_SOURCES,
} from "@/lib/offer-copy";

export const metadata: Metadata = {
  description: SITE_DESCRIPTION,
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
  description: SITE_DESCRIPTION,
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
  knowsAbout: ["AI transformation", "AI cost reduction", "Business process automation", "Workflow mapping"],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: START_FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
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

// The five steps cut down for the home page; the full text prints on /what-we-do. 15 Dec 2026: the
// method for any build; the Sprint's days are on /ai-profit-sprint. DRAFT: for Blake.
const STAGE_SHORT: Record<string, string> = {
  Audit: "We learn how your business actually runs: where the money goes, where your team's hours go, and how work moves between people and systems.",
  Rank: "Every place AI could help, ranked by what it returns against confidence and effort. One clear recommendation, and a roadmap for the rest.",
  Build: "We build, test and launch it inside the systems your team already uses, and train the people who'll use it. You approve decisions. We do the work.",
  Verify: "A written baseline comes first. Once it's live, we measure the change in your actual spend, revenue or hours, so nobody has to take our word for it.",
  Repeat: "We keep what we built running and improving, and take on the next item on your roadmap.",
};
const STAGES = HOW_WE_DO_IT.map((s) => ({ title: s.title, sub: s.sub, body: STAGE_SHORT[s.title] ?? s.body }));

const PEOPLE_CARDS = PEOPLE_SHORT.map((p) => {
  const person = PEOPLE.find((x) => x.name === p.name);
  return { ...p, role: person?.role ?? "", initials: person?.initials ?? "", src: person ? photoSrc(person.photoFile) : null };
});

/**
 * 15 Dec 2026 (Blake): "the main site pages should play into the pain that companies have felt
 * while attempting to implement AI into their business and then present us as the solution to
 * those shortcomings. We are AI experts." Then "Yes, restructure", into three ways to start, and
 * keep the explanations: "We need to make up for that lost good will with actual explanations."
 * Order: hero (his tagline, the fit call and the quiz), the stories (which one sounds like you),
 * the numbers, what we do, how we work, the three ways to start, the industries (learn first),
 * who you'd work with, why now, getting-started questions, the Sprint, its guarantee, then the
 * fit call. Every outside number prints with its basis and source. Nothing here claims a client
 * or a result; the proof rule is in src/lib/menu.ts.
 */
export default function Home() {
  return (
    <>
      <Hero />

      {/* 15 Dec 2026, later (Blake): the problem told as stories the owner can see themselves in,
          each answered by how we help. In place of his P&L problem section (now on the Sprint page). */}
      <Stories />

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

      {/* 15 Dec 2026 (Blake): the explanations stay, because a visitor who has never heard of us
          needs them. What Devize is and the three parts of the work, before how we do it. */}
      <Section id="what-we-do">
        <div className="max-w-3xl">
          <Eyebrow>{HOME_WHAT_WE_DO.eyebrow}</Eyebrow>
          <H2 className="mt-3">{HOME_WHAT_WE_DO.head}</H2>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">{HOME_WHAT_WE_DO.intro}</p>
        </div>
        <ol className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
          {ENGAGEMENT.parts.map((part, i) => (
            <li key={part.title} className="min-w-0 border-t-[3px] border-[var(--color-brand)] pt-5">
              <p className="brand-text-gradient font-[family-name:var(--font-display)] text-[1.25rem]">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 text-[1.5rem] font-extrabold leading-snug tracking-[-0.025em] text-[var(--color-ink)]">{part.title}</h3>
              <p className="mt-3 leading-relaxed text-[var(--color-ink-soft)]">{part.body}</p>
            </li>
          ))}
        </ol>
        <ArrowLink href="/what-we-do" className="mt-10">
          What we do, in detail
        </ArrowLink>
      </Section>

      <Section id="how-it-works" tint>
        {/* Wide screens (Blake, 30 Nov 2026): pins while the steps come in and the wheel turns to
            each one; src/components/how-it-works.tsx. Phones get the plain list. */}
        <HowItWorks
          stages={STAGES}
          heading={
            <>
              <Eyebrow>How we work</Eyebrow>
              <H2 className="mt-3 lg:text-[2.375rem] lg:[@media(max-height:860px)]:text-[2rem]">{HOW_WE_DO_IT_HEADING}</H2>
            </>
          }
          links={
            // Copy pass 30 Nov 2026 (DRAFT, for Blake): the quiz link here, so the reader who has
            // just seen the method can act on it without scrolling to the form.
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-x-10 sm:gap-y-4 lg:mt-5 lg:gap-x-8 lg:gap-y-2">
              <ArrowLink href={QUIZ.href}>{QUIZ.cta}</ArrowLink>
              <ArrowLink href="/industries/hvac#workflow">See a sample workflow map</ArrowLink>
              <ArrowLink href="/what-we-do">What we do</ArrowLink>
            </div>
          }
        />
      </Section>

      {/* The proof right after the method (Blake, 30 Nov 2026). Hidden until
          src/lib/case-studies.ts has one. */}
      <CaseStudies />

      {/* 15 Dec 2026 (Blake): the three ways to start, once the page has explained who we are. */}
      <StartPaths />

      {/* "Who it's built for", not "who we work with": copy_evidence and clickhere.md both
          say to write "built for", because "worked with" can imply past clients. */}
      <Section id="industries" tint>
        <div className="max-w-3xl">
          {/* 15 Dec 2026: "Learn first", the third of the three ways to start (StartPaths). */}
          <Eyebrow>Learn first</Eyebrow>
          {/* 15 Dec 2026 (DRAFT, for Blake): costs and revenue, the mission's two returns, in place of hours. */}
          <H2 className="mt-3">Find your industry. See where AI pays.</H2>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">
            {"Every kind of business has its own costs AI can cut and its own revenue that slips away. Each page follows the work through a typical business and shows what AI can take on at every step."}
          </p>
        </div>
        <div className="mt-12">
          <IndustryCarousel cards={CARDS} />
        </div>
      </Section>

      <Section id="people">
        <div className="max-w-3xl">
          <Eyebrow>Who you&apos;ll work with</Eyebrow>
          {/* The heading is the 30 Nov draft; the paragraph is FOUNDER_LED (DRAFT, for Blake). */}
          <H2 className="mt-3">No sales team, no hand-off.</H2>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">{FOUNDER_LED}</p>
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

      <Section id="why-now" tint>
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

      {/* 15 Dec 2026: questions about getting started (START_FAQ), with FAQPage data. */}
      <Section id="questions" narrow>
        <Eyebrow>Getting started</Eyebrow>
        <H2 className="mt-3">Questions owners ask before they start.</H2>
        <FaqList items={START_FAQ} className="mt-9" />
        <ArrowLink href="/what-we-do#questions" className="mt-8">
          More questions about how we work
        </ArrowLink>
      </Section>

      {/* 15 Dec 2026 (Blake): the funnel lands on the Sprint, "the outcome of the funnel". */}
      <Section id="start" tint>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div className="min-w-0">
            <Eyebrow>{SPRINT_TEASER.eyebrow}</Eyebrow>
            <H2 className="mt-3">{SPRINT_TEASER.head}</H2>
            <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">{SPRINT_TEASER.body}</p>
            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
              <Button href="#contact" native size="lg" className="self-start">
                {OFFER.cta}
              </Button>
              <ArrowLink href="/ai-profit-sprint">See everything in the Sprint</ArrowLink>
            </div>
          </div>
          <ol className="min-w-0 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            {SPRINT_TEASER.timeline.map((t) => (
              <li key={t.when} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 py-5">
                <span className="brand-text-gradient font-[family-name:var(--font-display)] text-[1.5rem] leading-tight">{t.when}</span>
                <span className="leading-relaxed text-[var(--color-ink-soft)]">{t.what}</span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Old links to #menu and #tiers on the home page keep landing here. slant-top: the lower edge is
          square, because the dark contact section comes right after it and a slant would
          leave a wedge of white between the two. The wrapper puts the lilac of the section
          above behind the slanted top, where the white page used to show as a wedge. */}
      <div className="bg-[var(--color-surface-raised)]">
        <section id="menu" className="on-navy slant-top scroll-mt-24 bg-[var(--color-navy)]">
          <span id="tiers" aria-hidden="true" className="block scroll-mt-24" />
          <Container className="py-12 text-center md:py-16">
            <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-lilac)]">{NOTHING_TO_FIX.eyebrow}</p>
            <H2 className="mx-auto mt-3 max-w-3xl">{NOTHING_TO_FIX.head}</H2>
            <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-white/90 md:text-xl">{NOTHING_TO_FIX.body}</p>
            <p className="mx-auto mt-5 max-w-2xl font-bold leading-relaxed text-white md:text-xl">{NOTHING_TO_FIX.close}</p>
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
            {/* 15 Dec 2026: Blake's section 9 heading; the line under it is CONTACT_LINE. */}
            <H2>{FINAL_CTA.head}</H2>
            <p className="mt-5 leading-relaxed text-white/90 md:text-xl">{GET_IN_TOUCH}</p>
            <p className="mt-3 text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-lilac)]">{FINAL_CTA.under}</p>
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

      <JsonLd data={[organizationSchema, websiteSchema, faqSchema]} />
    </>
  );
}
