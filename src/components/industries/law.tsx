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
      <PageHero
        eyebrow={<Crumb name="Law firms" />}
        title="Some of your callers will never tell anyone they called."
        subhead="They call once and rarely leave a message. Miss it, and the next firm on the list gets the case."
        lead="It might be a DUI at 2am or a will someone has put off for years. Meanwhile your paralegals retype intake notes and your attorneys draft routine documents by hand. And anything that answers for you has to stay inside your bar's rules on AI and client confidentiality."
      >
        <TradeArrow />
      </PageHero>

      <WorkflowMap slug="law-firms" noun="a law firm" />

      <TradeClose slug="law-firms" />
    </>
  );
}
