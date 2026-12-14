import { Crumb, TradeArrow, TradeClose, WorkflowMap } from "@/components/industries/shared";
import { PageHero } from "@/components/page-parts";

/**
 * HVAC: the opening, the workflow map and HVAC's case studies (30 Nov 2026, Blake: the
 * industry pages are represented by case studies). The listing, ads and review sections went
 * with the specific services; see src/components/industries/shared.tsx.
 */
export default function HvacPage() {
  return (
    <>
      {/* Bold pass 30 Nov 2026 (DRAFT, for Blake): the subhead names who loses the job, and the
          lead carries the moment on into the quote and the follow-up, from this page's workflow map. */}
      <PageHero
        eyebrow={<Crumb name="HVAC" />}
        title="The AC quit at 6:40. Your office closed at 5."
        subhead="That job goes to whoever picks up. Tonight, that isn't you."
        lead="Nobody shops for AC repair on a nice day. They call when the house is hot, and they keep dialling until someone answers. Then the replacement quote waits for your evening, and the follow-up waits for someone to remember."
      >
        <TradeArrow />
      </PageHero>

      <WorkflowMap slug="hvac" noun="an HVAC company" />

      <TradeClose slug="hvac" />
    </>
  );
}
