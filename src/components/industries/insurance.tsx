import { Crumb, TradeArrow, TradeClose, WorkflowMap } from "@/components/industries/shared";
import { PageHero } from "@/components/page-parts";

/**
 * Insurance agencies (15 Dec 2026, Blake). The opening, the workflow map and the agency's case
 * studies. No outside facts, so nothing to cite; coverage decisions stay with a licensed agent.
 */
export default function InsurancePage() {
  return (
    <>
      {/* 15 Dec 2026 (DRAFT, for Blake): the re-keying across carriers, and the renewals it delays. */}
      <PageHero
        eyebrow={<Crumb name="Insurance agencies" />}
        title="Your producers should be selling, not retyping."
        subhead="The same applicant goes into every carrier's portal, and renewals wait for someone to reach the list."
        lead="Intake gets taken twice, quoting means entering the same details carrier by carrier, and the service team's day goes to certificates and ID cards. Renewals get worked late, and coverage gaps never get raised. And a licensed agent still makes every coverage call."
      >
        <TradeArrow />
      </PageHero>

      <WorkflowMap slug="insurance-agencies" noun="an insurance agency" />

      <TradeClose slug="insurance-agencies" />
    </>
  );
}
