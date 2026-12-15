import { Crumb, TradeArrow, TradeClose, WorkflowMap } from "@/components/industries/shared";
import { PageHero } from "@/components/page-parts";

/**
 * Ecommerce brands (15 Dec 2026, Blake). The opening, the workflow map and the brand's case
 * studies. No outside facts, so nothing to cite.
 */
export default function EcommercePage() {
  return (
    <>
      {/* 15 Dec 2026 (DRAFT, for Blake): the inbox, the listings and the reorder spreadsheet. */}
      <PageHero
        eyebrow={<Crumb name="Ecommerce brands" />}
        title="Your team should be growing the brand, not answering where's-my-order."
        subhead="The inbox, the listings and the reorder spreadsheet all run on someone's afternoon."
        lead="Customers ask the same order and return questions all day. Listings get written channel by channel, reorder points live in a spreadsheet, and the weekly numbers come from four dashboards. Refunds, purchase orders and prices still get a person's sign-off."
      >
        <TradeArrow />
      </PageHero>

      <WorkflowMap slug="ecommerce-brands" noun="an ecommerce brand" />

      <TradeClose slug="ecommerce-brands" />
    </>
  );
}
