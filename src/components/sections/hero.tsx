import { ArrowLink, PageHero } from "@/components/page-parts";
import { LABEL, QUIZ } from "@/lib/offer-copy";

export default function Hero() {
  return (
    <PageHero
      // Repositioned 2026-11-30 (Blake): AI transformation and automation as a service.
      // DRAFT: for Blake to confirm.
      title={
        <>
          Scale your service business <span className="block text-[var(--color-lilac)]">without adding headcount.</span>
        </>
      }
      imageTop
      subhead="Every business has one step that holds back everything else. We find it and put AI there."
      // Advisors and builders, both (Blake, 30 Nov 2026).
      lead={`Devize is an ${LABEL} for service-based businesses. We measure how work moves through your business, advise you on what to change and what to skip, then build the automation ourselves, one step at a time.`}
    >
      <ArrowLink href={QUIZ.href} tone="light">
        {QUIZ.cta}
      </ArrowLink>
    </PageHero>
  );
}
