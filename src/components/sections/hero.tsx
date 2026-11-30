import { ArrowLink, PageHero } from "@/components/page-parts";
import { LABEL, QUIZ } from "@/lib/offer-copy";

export default function Hero() {
  return (
    <PageHero
      // Repositioned 2026-11-30 (Blake): "We are strategic and implementation advisors for how
      // AI can be used to automate people's service business so they can work on the business
      // and not in it." DRAFT: for Blake to confirm.
      title={
        <>
          Scale your service business <span className="block text-[var(--color-lilac)]">without adding headcount.</span>
        </>
      }
      imageTop
      subhead="We show you where AI belongs in your business and build it for you, so you can work on the business, not in it."
      lead={`Devize is an ${LABEL} for service-based businesses. We measure how work moves through your business and where each person's time goes, recommend what to automate and what to skip, then build it one step at a time.`}
    >
      <ArrowLink href={QUIZ.href} tone="light">
        {QUIZ.cta}
      </ArrowLink>
    </PageHero>
  );
}
