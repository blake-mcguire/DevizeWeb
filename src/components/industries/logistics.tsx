import { Crumb, TradeArrow, TradeClose, WorkflowMap } from "@/components/industries/shared";
import { PageHero } from "@/components/page-parts";

/**
 * Logistics companies (15 Dec 2026, Blake: "Logistics, Construction and Ecommerce should have
 * pages"). The opening, the workflow map and the company's case studies. No outside facts, so
 * nothing to cite.
 */
export default function LogisticsPage() {
  return (
    <>
      {/* 15 Dec 2026 (DRAFT, for Blake): quotes, check calls and paperwork, and the billing they hold up. */}
      <PageHero
        eyebrow={<Crumb name="Logistics companies" />}
        title="Your dispatchers should be moving freight, not making check calls."
        subhead="Quotes get built by hand, status gets chased by phone, and invoices wait on paperwork."
        lead="Rate requests arrive all day, and each quote starts from a rate sheet. Load details get typed into the TMS, then into a message to the driver. Customers email for status, PODs arrive as photos, and billing waits until someone matches them. Your team still approves every rate, every load and every payment."
      >
        <TradeArrow />
      </PageHero>

      <WorkflowMap slug="logistics-companies" noun="a logistics company" />

      <TradeClose slug="logistics-companies" />
    </>
  );
}
