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
      {/* 15 Dec 2026 (DRAFT, for Blake): the opening names the back-office work across the workflow, not only the missed call. */}
      <PageHero
        eyebrow={<Crumb name="HVAC" />}
        title="The jobs get done. The paperwork doesn't."
        subhead="Quotes written at night, invoices out days late, renewals nobody chased. That's where the money leaks."
        lead="Your techs finish the work in the field. Then the replacement quote waits for your evening, tickets pile up on the dash, dispatch runs on phone calls and memory, and tune-up renewals depend on someone working down a list."
      >
        <TradeArrow />
      </PageHero>

      <WorkflowMap slug="hvac" noun="an HVAC company" />

      <TradeClose slug="hvac" />
    </>
  );
}
