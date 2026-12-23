import { ArrowLink, Container } from "@/components/page-parts";
import { Button } from "@/components/ui/button";
import { QUIZ } from "@/lib/offer-copy";

/**
 * The hubs' call to action: the quiz at /bottleneck, the AI Readiness Assessment since 17 Dec 2026 (Blake,
 * 2026-12-14: "Interested in automating your XYZ business? Get a custom AI roadmap
 * today", leading to the quiz). The button and link use the quiz's one name (QUIZ in
 * src/lib/offer-copy.ts), so the click lands on what it promised.
 *
 * "band": the navy strip near the top of a hub. "panel": the purple close at the bottom.
 * The link carries the hub (?industry=<slug>), so the quiz starts with that kind of
 * business already picked (tradeOptionsFor in src/lib/quiz.ts).
 */

// The description the quiz page itself uses (src/app/(site)/bottleneck/page.tsx).
const WHAT_YOU_GET = "About three minutes of questions show where your business is held up, what it's costing you, and what we'd automate first.";

export function RoadmapCta({ hub, business, variant }: { hub: string; business: string; variant: "band" | "panel" }) {
  const heading = `Interested in automating your ${business}?`;
  const href = `${QUIZ.href}?industry=${hub}`;
  if (variant === "band") {
    return (
      <section aria-label={QUIZ.short} className="on-navy slant bg-[var(--color-navy)]">
        <Container className="flex flex-col gap-5 py-10 md:flex-row md:items-center md:justify-between md:gap-12 md:py-12">
          <div className="max-w-2xl">
            <p className="text-[1.375rem] font-extrabold leading-snug tracking-[-0.02em] md:text-[1.625rem]">{heading}</p>
            <p className="mt-2 leading-relaxed text-white/85">Get your AI Readiness Assessment, free. {WHAT_YOU_GET}</p>
          </div>
          <ArrowLink href={href} tone="light" className="shrink-0">
            {QUIZ.short}
          </ArrowLink>
        </Container>
      </section>
    );
  }
  return (
    <section aria-label={QUIZ.short} className="bg-paper">
      <Container className="pb-16 md:pb-24">
        <div className="on-navy flex flex-col gap-6 bg-[var(--color-panel)] px-6 py-8 md:flex-row md:items-center md:justify-between md:gap-12 md:px-10 md:py-10">
          <div className="max-w-3xl">
            <p className="font-[family-name:var(--font-display)] text-[1.75rem] leading-tight text-white md:text-[2.25rem]">{heading}</p>
            <p className="mt-3 text-[1.0625rem] leading-relaxed text-white/90">Get your AI Readiness Assessment, free. {WHAT_YOU_GET}</p>
          </div>
          <Button href={href} variant="white" className="shrink-0 self-start md:self-auto">
            {QUIZ.short}
          </Button>
        </div>
      </Container>
    </section>
  );
}
