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
          lead adds the quote nobody followed up, the follow-up step of this page's workflow map (since
          17 Dec 2026 it comes before the bill, so the flow chart runs in the order a job moves). */}
      {/* 15 Dec 2026 (DRAFT, for Blake): the opening names the back-office work across the workflow, not only the missed call. */}
      <PageHero
        eyebrow={<Crumb name="Plumbing companies" />}
        title="The big job waits for your evening."
        subhead="Water heater quotes written at the kitchen table. Invoices days late. Follow-ups never sent."
        lead="Emergencies get fitted around booked jobs by phone, one call at a time. Bigger quotes wait until you have a quiet evening, paper tickets turn into invoices days later, and the quote that didn't close never hears from you again."
      >
        <TradeArrow />
      </PageHero>

      <WorkflowMap slug="plumbing-companies" noun="a plumbing company" />

      <TradeClose slug="plumbing-companies" />
    </>
  );
}
