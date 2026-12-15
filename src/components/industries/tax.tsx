import { Crumb, TradeArrow, TradeClose, WorkflowMap } from "@/components/industries/shared";
import { PageHero } from "@/components/page-parts";

/**
 * Tax firms (15 Dec 2026, Blake). The opening, the workflow map and the firm's case studies. No
 * outside facts or deadlines quoted, so nothing to cite.
 */
export default function TaxPage() {
  return (
    <>
      {/* 15 Dec 2026 (DRAFT, for Blake): the season's chasing, and the planning it crowds out. */}
      <PageHero
        eyebrow={<Crumb name="Tax firms" />}
        title="Tax season shouldn't run on reminder emails."
        subhead="Organizers come back late, documents arrive as photos, and preparers key in the same figures."
        lead="Half the season goes to chasing missing 1099s and K-1s, sorting what does arrive, and answering where's-my-refund calls. Extensions pile up, and the planning conversations that keep clients coming back never happen. And every figure still gets a preparer's eyes before anything is filed."
      >
        <TradeArrow />
      </PageHero>

      <WorkflowMap slug="tax-firms" noun="a tax firm" />

      <TradeClose slug="tax-firms" />
    </>
  );
}
