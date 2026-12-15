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
      {/* 15 Dec 2026 (DRAFT, for Blake): the opening names the back-office work across the workflow, not only the missed call. */}
      <PageHero
        eyebrow={<Crumb name="Walk-in clinics" />}
        title="Every patient gets typed in twice."
        subhead="Clipboards retyped, coverage checked by hand, and claims held up at the desk."
        lead="Your staff answer the same three questions all day: are you open, how long's the wait, do you take my plan. Then the clipboard gets retyped, coverage gets checked by hand, and claims and follow-ups wait for someone to find time."
      >
        <TradeArrow />
      </PageHero>

      <WorkflowMap slug="walk-in-clinics" noun="a walk-in clinic" />

      <TradeClose slug="walk-in-clinics" />
    </>
  );
}
