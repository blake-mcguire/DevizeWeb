import { Crumb, TradeArrow, TradeClose, WorkflowMap } from "@/components/industries/shared";
import { PageHero } from "@/components/page-parts";

/**
 * Construction companies (15 Dec 2026, Blake). The opening, the workflow map and the company's
 * case studies. No outside facts, so nothing to cite.
 */
export default function ConstructionPage() {
  return (
    <>
      {/* 15 Dec 2026 (DRAFT, for Blake): estimates, RFIs and change orders, and the money they leave behind. */}
      <PageHero
        eyebrow={<Crumb name="Construction companies" />}
        title="Your project managers should be on site, not in their inbox."
        subhead="Estimates eat evenings, RFIs live in email threads, and change orders get billed late."
        lead="Plans get counted by hand, sub quotes come back in every format, and daily reports get written from memory at the end of the day. Extra work gets done before anyone writes the change order, and pay apps get assembled by hand every month. Your estimators and project managers still make every call."
      >
        <TradeArrow />
      </PageHero>

      <WorkflowMap slug="construction-companies" noun="a construction company" />

      <TradeClose slug="construction-companies" />
    </>
  );
}
