import { Crumb, TradeArrow, TradeClose, WorkflowMap } from "@/components/industries/shared";
import { PageHero } from "@/components/page-parts";

/**
 * Accounting firms (15 Dec 2026, Blake: the professional firms are "higher impact than any of the
 * home service business"). The opening, the workflow map and the firm's case studies, like the
 * other trade pages. No outside facts, so nothing to cite.
 */
export default function AccountingPage() {
  return (
    <>
      {/* 15 Dec 2026 (DRAFT, for Blake): the month-end chase, and the advice it pushes back. */}
      <PageHero
        eyebrow={<Crumb name="Accounting firms" />}
        title="Your clients pay for advice. Your team spends the month chasing receipts."
        subhead="The first week of every month goes to chasing, coding and rebuilding the same reports."
        lead="Statements and receipts arrive late and in every format. Someone codes the same vendors by hand, the reports get rebuilt, and the close gets reviewed in a rush. The advisory work your clients value most is what gets pushed back. And nothing that touches a client's books should skip your team's review."
      >
        <TradeArrow />
      </PageHero>

      <WorkflowMap slug="accounting-firms" noun="an accounting firm" />

      <TradeClose slug="accounting-firms" />
    </>
  );
}
