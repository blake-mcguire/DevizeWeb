import { Crumb, TradeArrow, TradeClose, WorkflowMap } from "@/components/industries/shared";
import { PageHero } from "@/components/page-parts";

/**
 * Veterinary clinics: the opening, the workflow map and vet case studies (30 Nov 2026, Blake:
 * the industry pages are represented by case studies). The listing, review and ads sections
 * went with the specific services; see src/components/industries/shared.tsx.
 */
export default function VeterinaryPage() {
  return (
    <>
      {/* 30 Nov 2026 (DRAFT, for Blake): "your listing" became "your phone", the step this page's
          workflow map starts with. */}
      {/* Bold pass 30 Nov 2026 (DRAFT, for Blake): the subhead adds the urgency, and the lead ends on
          the front desk from this page's workflow map. "Say where to go instead" is unchanged. */}
      {/* 15 Dec 2026 (DRAFT, for Blake): the opening names the back-office work across the workflow, not only the missed call. */}
      <PageHero
        eyebrow={<Crumb name="Veterinary clinics" />}
        title="The day ends. The follow-ups don't."
        subhead="Discharge notes, refills, reminders and check-in calls, all waiting at close."
        lead="Vaccine and wellness reminders go out late because they depend on someone working down a list. Appointments, boarding and grooming share one phone line. And if you see emergencies, worried owners need to reach a person fast, which is hard when the desk is buried in admin."
      >
        <TradeArrow />
      </PageHero>

      <WorkflowMap slug="veterinary-clinics" noun="a vet clinic" />

      <TradeClose slug="veterinary-clinics" />
    </>
  );
}
