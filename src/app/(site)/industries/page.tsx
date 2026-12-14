import type { Metadata } from "next";
import { ArrowLink, GetInTouch, H2, PageHero, Section } from "@/components/page-parts";
import { TradeIcon } from "@/components/trade-icon";
import { INDUSTRIES } from "@/lib/industries";
import { EMAIL } from "@/lib/offer-copy";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "HVAC, dental clinics, law firms, walk-in clinics, veterinary clinics and plumbing companies. A page for each, with how a job moves through the business, where it gets stuck and what AI can take on there.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      {/* Copy pass 30 Nov 2026 (DRAFT, for Blake): the subhead now names both reasons, more hires and more of the owner's hours.
          Bold pass 30 Nov 2026 (DRAFT, for Blake): the title is about the owner's hours, the subhead
          makes both reasons concrete (a hire, a late night), and the lead tells the reader to pick one. */}
      <PageHero
        eyebrow="Industries"
        title="Every trade loses hours in its own places."
        subhead="If every new job means another hire or another late night, this is for you."
        lead="Pick yours. Each page follows a job from the first call to the paid invoice, shows where it usually stalls, and what AI can take off your people at each step."
      />

      <div className="pt-14 md:pt-20">
        <Section band>
          <H2 className="sr-only">The six kinds of business</H2>
          <ul className="grid grid-cols-1 gap-y-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
            {INDUSTRIES.map((industry, i) => (
              <li key={industry.slug} className={`flex min-w-0 flex-col lg:px-9 ${i % 3 === 0 ? "lg:pl-0" : "lg:border-l lg:border-[var(--color-border)]"}`}>
                <span className="grid h-14 w-14 place-items-center rounded-full bg-white/10 text-[var(--color-lilac)]">
                  <TradeIcon slug={industry.slug} className="h-7 w-7" />
                </span>
                <h2 className="mt-5 font-[family-name:var(--font-display)] text-[1.75rem] leading-[1.12] text-white">{industry.name}</h2>
                <p className="mt-3 text-[1.1875rem] font-bold leading-snug text-[var(--color-lilac)]">{industry.hook}</p>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-white/85">{industry.line}</p>
                <div className="mt-auto pt-6">
                  <ArrowLink href={`/industries/${industry.slug}`} tone="light" ariaLabel={`Read the ${industry.name} page`}>
                    Read the page
                  </ArrowLink>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      {/* Full width with a capped line, so the paragraph starts on the same left edge as the strip under it. */}
      <Section className="py-12 md:py-16">
        {/* Bold pass 30 Nov 2026 (DRAFT, for Blake): a question the reader answers, then the email. */}
        <p className="max-w-3xl leading-relaxed text-[var(--color-ink-soft)]">
          Run a different service business that serves the public? Email{" "}
          <a href={`mailto:${EMAIL}`} className="font-bold text-[var(--color-brand)] underline decoration-[var(--color-brand)]/30 underline-offset-4 hover:decoration-[var(--color-brand)]">
            {EMAIL}
          </a>
          {", tell us what you do, and we'll tell you where we'd look first."}
        </p>
      </Section>

      <GetInTouch />
    </>
  );
}
