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
      {/* 15 Dec 2026 (DRAFT, for Blake): the opening names the back-office work across the workflow, not only the missed call. */}
      <PageHero
        eyebrow={<Crumb name="Dental clinics" />}
        title="Your front desk runs the practice by phone."
        subhead="Insurance checks, recalls, confirmations and cancelled chairs, one call at a time."
        lead="Every clinic day starts with plans verified by phone or portal. Cancelled chairs stay empty because nobody had time to work the short-notice list, and accepted treatment stalls without a follow-up. And anything that touches patient information has to stay inside HIPAA."
      >
        <TradeArrow />
      </PageHero>

      <WorkflowMap slug="dental-clinics" noun="a dental practice" />

      <TradeClose slug="dental-clinics" />
    </>
  );
}
