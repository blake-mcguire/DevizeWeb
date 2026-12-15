import type { ComponentType } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AccountingPage from "@/components/industries/accounting";
import AuditPage from "@/components/industries/audit";
import ConstructionPage from "@/components/industries/construction";
import DentalPage from "@/components/industries/dental";
import EcommercePage from "@/components/industries/ecommerce";
import HvacPage from "@/components/industries/hvac";
import InsurancePage from "@/components/industries/insurance";
import LawPage from "@/components/industries/law";
import LogisticsPage from "@/components/industries/logistics";
import PlumbingPage from "@/components/industries/plumbing";
import TaxPage from "@/components/industries/tax";
import VeterinaryPage from "@/components/industries/veterinary";
import WalkInPage from "@/components/industries/walk-in";
import { IndustryNav } from "@/components/hubs/industry-nav";
import { INDUSTRIES, industryBySlug } from "@/lib/industries";

type Props = { params: Promise<{ slug: string }> };

/** Only the listed trades exist; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = industryBySlug(slug);
  if (!industry) return {};
  return {
    title: industry.title,
    description: industry.metaDescription,
    alternates: { canonical: `/industries/${industry.slug}` },
  };
}

/**
 * One component per trade, not one template. Blake, 2026-11-04: "Very repetive
 * pages." Each page has its own opening and its own shape, and they share only
 * the small parts in src/components/industries/shared.tsx.
 */
const PAGES: Record<string, ComponentType> = {
  "accounting-firms": AccountingPage,
  "tax-firms": TaxPage,
  "audit-firms": AuditPage,
  "insurance-agencies": InsurancePage,
  "logistics-companies": LogisticsPage,
  "ecommerce-brands": EcommercePage,
  "construction-companies": ConstructionPage,
  hvac: HvacPage,
  "dental-clinics": DentalPage,
  "law-firms": LawPage,
  "walk-in-clinics": WalkInPage,
  "veterinary-clinics": VeterinaryPage,
  "plumbing-companies": PlumbingPage,
};

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const Page = PAGES[slug];
  const industry = industryBySlug(slug);
  if (!Page || !industry) notFound();
  // Blake, 15 Dec 2026: the trade's blog and FAQ at the top of the page (src/components/hubs/industry-nav.tsx).
  return (
    <>
      <IndustryNav hub={industry.hub} current={slug} />
      <Page />
    </>
  );
}
