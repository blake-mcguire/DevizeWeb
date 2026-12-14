import { Crumb, TradeArrow, TradeClose, WorkflowMap } from "@/components/industries/shared";
import { PageHero } from "@/components/page-parts";

/**
 * Dental: the opening, the workflow map and dental's case studies (30 Nov 2026, Blake: the
 * industry pages are represented by case studies). The review, listing and ads sections went
 * with the specific services; see src/components/industries/shared.tsx.
 */
export default function DentalPage() {
  return (
    <>
      {/* 30 Nov 2026 (DRAFT, for Blake): the opening was about review replies; it now matches the
          card in industries.ts, the calls that land while the desk is busy. */}
      {/* Bold pass 30 Nov 2026 (DRAFT, for Blake): a shorter title, a subhead with the cost (one
          hangs up), and a lead that adds the desk's other work from this page's workflow map. */}
      <PageHero
        eyebrow={<Crumb name="Dental clinics" />}
        title="A toothache at 7am. A new family looking on Saturday."
        subhead="Both call while your front desk is checking someone in. One of them hangs up."
        lead="The first needs to be seen today. The second wants to know you take their plan before they book. Meanwhile your team is verifying insurance, chasing recalls and filling cancelled chairs by phone, one name at a time."
      >
        <TradeArrow />
      </PageHero>

      <WorkflowMap slug="dental-clinics" noun="a dental practice" />

      <TradeClose slug="dental-clinics" />
    </>
  );
}
