import { Crumb, TradeArrow, TradeClose, WorkflowMap } from "@/components/industries/shared";
import { PageHero } from "@/components/page-parts";

/**
 * Walk-in clinics: the opening, the workflow map and walk-in case studies (30 Nov 2026, Blake:
 * the industry pages are represented by case studies). The listing questions, review, ads and
 * privacy sections went with the specific services; see src/components/industries/shared.tsx.
 */
export default function WalkInPage() {
  return (
    <>
      {/* Copy pass 30 Nov 2026 (DRAFT, for Blake): the opening counts the staff time those
          questions take, from this page's workflow map. */}
      {/* Bold pass 30 Nov 2026 (DRAFT, for Blake): the title is the three questions themselves, and
          the lead walks the patient through the rest of this page's workflow map. */}
      <PageHero
        eyebrow={<Crumb name="Walk-in clinics" />}
        title="Are you open? How long's the wait? Do you take my plan?"
        subhead="Your staff answer those three questions all day, instead of the patient in front of them."
        lead="Someone with a sore throat on a Sunday checks those facts on a phone and goes wherever answers. Then their clipboard gets retyped, their coverage gets checked by hand, and their follow-up waits for someone to find time."
      >
        <TradeArrow />
      </PageHero>

      <WorkflowMap slug="walk-in-clinics" noun="a walk-in clinic" />

      <TradeClose slug="walk-in-clinics" />
    </>
  );
}
