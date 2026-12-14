import { Crumb, TradeArrow, TradeClose, WorkflowMap } from "@/components/industries/shared";
import { PageHero } from "@/components/page-parts";

/**
 * Plumbing: the opening, the workflow map and plumbing's case studies (30 Nov 2026, Blake:
 * the industry pages are represented by case studies). The listing, ads and review sections
 * went with the specific services; see src/components/industries/shared.tsx.
 */
export default function PlumbingPage() {
  return (
    <>
      {/* Copy pass 30 Nov 2026 (DRAFT, for Blake): the opening is about answering and the quote
          waiting on the owner's evening, not the website. The lead matches the card in industries.ts. */}
      {/* Bold pass 30 Nov 2026 (DRAFT, for Blake): the subhead says where the caller goes, and the
          lead adds the quote nobody followed up, the last step of this page's workflow map. */}
      <PageHero
        eyebrow={<Crumb name="Plumbing companies" />}
        title="Water is on the floor."
        subhead="Nobody with a wet floor waits for a callback. They dial the next plumber."
        lead="A burst pipe goes to whoever answers. The water heater quote waits for an evening at your kitchen table, and the customer doesn't wait with it. Neither does the quote nobody followed up."
      >
        <TradeArrow />
      </PageHero>

      <WorkflowMap slug="plumbing-companies" noun="a plumbing company" />

      <TradeClose slug="plumbing-companies" />
    </>
  );
}
