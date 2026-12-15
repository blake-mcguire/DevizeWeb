import { Crumb, TradeArrow, TradeClose, WorkflowMap } from "@/components/industries/shared";
import { PageHero } from "@/components/page-parts";

/**
 * Audit firms (15 Dec 2026, Blake). The opening, the workflow map and the firm's case studies. No
 * standards are quoted, so nothing to cite; the page says only that judgment and sign-off stay
 * with the firm.
 */
export default function AuditPage() {
  return (
    <>
      {/* 15 Dec 2026 (DRAFT, for Blake): the matching and paperwork, and the judgment it crowds out. */}
      <PageHero
        eyebrow={<Crumb name="Audit firms" />}
        title="Your seniors should be reviewing judgment, not tie-outs."
        subhead="PBC lists, tick and tie, and rolled-forward workpapers eat the hours of every engagement."
        lead="Fieldwork waits on support the client sends late and badly named. Staff match samples to invoices by hand, and last year's workpapers get rolled forward and reformatted. AI can take the matching and the paperwork. Your team keeps every conclusion and every sign-off, inside your own quality and independence requirements."
      >
        <TradeArrow />
      </PageHero>

      <WorkflowMap slug="audit-firms" noun="an audit firm" />

      <TradeClose slug="audit-firms" />
    </>
  );
}
