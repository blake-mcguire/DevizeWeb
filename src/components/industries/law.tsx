import { Crumb, TradeArrow, TradeClose, WorkflowMap } from "@/components/industries/shared";
import { PageHero } from "@/components/page-parts";

/**
 * Law firms: the opening, the workflow map and law case studies (30 Nov 2026, Blake: the
 * industry pages are represented by case studies). The intake-rules, listing, review and ads
 * sections went with the specific services; see src/components/industries/shared.tsx. The
 * workflow map's own note still says nothing goes live without the firm's sign-off and its
 * bar's rules on AI and client confidentiality.
 */
export default function LawPage() {
  return (
    <>
      {/* 30 Nov 2026 (DRAFT, for Blake): the lead was about what bar rules allow in ads and review
          replies; it's now about whatever answers for the firm, which the same rules govern. */}
      {/* Bold pass 30 Nov 2026 (DRAFT, for Blake): the subhead names who gets the case, and the lead
          adds the hours from this page's workflow map. The bar-rules clause is unchanged. */}
      {/* 15 Dec 2026 (DRAFT, for Blake): the opening names the back-office work across the workflow, not only the missed call. */}
      <PageHero
        eyebrow={<Crumb name="Law firms" />}
        title="Your attorneys bill hours. Your intake eats them."
        subhead="The same facts get typed three times, and routine first drafts cost attorney time."
        lead="A call becomes a form, the form becomes a record in the case system, and someone types it each time. First drafts of routine documents wait for an attorney, and time entries get rebuilt at month's end. And anything that answers for you has to stay inside your bar's rules on AI and client confidentiality."
      >
        <TradeArrow />
      </PageHero>

      <WorkflowMap slug="law-firms" noun="a law firm" />

      <TradeClose slug="law-firms" />
    </>
  );
}
