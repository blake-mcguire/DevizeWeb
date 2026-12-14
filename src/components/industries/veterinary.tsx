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
      <PageHero
        eyebrow={<Crumb name="Veterinary clinics" />}
        title="The dog ate something at 9pm."
        subhead="The owner is scared, on the phone, and needs an answer now."
        lead="If you see emergencies, they need to know now. If you don't, the kindest thing your phone can do is say where to go instead. And in the daytime, your front desk is checking in patients while that same phone keeps ringing."
      >
        <TradeArrow />
      </PageHero>

      <WorkflowMap slug="veterinary-clinics" noun="a vet clinic" />

      <TradeClose slug="veterinary-clinics" />
    </>
  );
}
