/**
 * The industry hubs (/ai-automation/<slug>): one page per industry where Blake collects
 * the automation ideas he has for it, the deep-dive posts tagged with it, and a button to
 * the AI Readiness Assessment quiz (/bottleneck, QUIZ in src/lib/offer-copy.ts). Blake, 2026-12-14: Accounting, Tax, Audit, Insurance, Healthcare,
 * Logistics, Home Services, Construction, Ecommerce, Coaching, Info, SaaS and Law.
 * 17 Dec 2026 (Blake: "remove ecommerce companies, I would like to keep a service based focus"): Ecommerce came off. Its hub was never written or live.
 * 17 Dec 2026 (Blake: "remove Saas, They tend to be relatively advanced"): SaaS came off too, also never written or live.
 * Info Products stay (Blake, same day: "Info Products can stay sometimes they have fulfillment on the backend").
 *
 * Add an industry by adding a line here; the admin and the site pick it up (also add it to
 * radar/mission.yaml's industries if the radar should write angles for it). Never change a slug once its hub is live: it is the page's URL.
 *
 * No server-only imports: the admin editor in the browser uses this file too.
 */

export type HubIndustry = {
  slug: string;
  /** Short name for menus, chips and the admin. */
  name: string;
  /** Who the page is for, as it reads in a sentence: "AI automation for accounting firms". */
  audience: string;
  /** One of them: "Interested in automating your accounting firm?" */
  business: string;
};

export const HUB_BASE = "/ai-automation";

/** In the same order as the industry pages (Blake, 15 Dec 2026): professional firms first, then healthcare, logistics, construction and home services, then the rest. */
export const HUB_INDUSTRIES: HubIndustry[] = [
  { slug: "accounting-firms", name: "Accounting", audience: "accounting firms", business: "accounting firm" },
  { slug: "tax-firms", name: "Tax", audience: "tax firms", business: "tax firm" },
  { slug: "audit-firms", name: "Audit", audience: "audit firms", business: "audit firm" },
  { slug: "law-firms", name: "Law", audience: "law firms", business: "law firm" },
  { slug: "insurance-agencies", name: "Insurance", audience: "insurance agencies", business: "insurance agency" },
  { slug: "healthcare-practices", name: "Healthcare", audience: "healthcare practices", business: "healthcare practice" },
  { slug: "logistics-companies", name: "Logistics", audience: "logistics companies", business: "logistics company" },
  { slug: "construction-companies", name: "Construction", audience: "construction companies", business: "construction company" },
  { slug: "home-services", name: "Home Services", audience: "home service businesses", business: "home service business" },
  { slug: "coaching-businesses", name: "Coaching", audience: "coaching businesses", business: "coaching business" },
  { slug: "info-product-businesses", name: "Info Products", audience: "info product businesses", business: "info product business" },
];

export function hubIndustry(slug: string): HubIndustry | undefined {
  return HUB_INDUSTRIES.find((i) => i.slug === slug);
}

export function hubPath(slug: string): string {
  return `${HUB_BASE}/${slug}`;
}

/**
 * Where a business loses its time. An idea can be tagged with the ones it fixes (optional);
 * the hub prints them under the idea's title. Keep the ids stable: idea files store them.
 * The labels can be reworded freely.
 */
export const AREAS = [
  { id: "phones", label: "Answering calls and missed calls" },
  { id: "chasing", label: "Chasing clients for documents, info or replies" },
  { id: "scheduling", label: "Scheduling, reminders and no-shows" },
  { id: "intake", label: "Intake and onboarding new clients" },
  { id: "data-entry", label: "Data entry and copying between systems" },
  { id: "billing", label: "Billing, claims and collections" },
  { id: "quotes", label: "Quotes, proposals and estimates" },
  { id: "support", label: "Answering the same customer questions" },
  { id: "reporting", label: "Reports and status updates" },
  { id: "leads", label: "Following up with leads" },
] as const;

export type AreaId = (typeof AREAS)[number]["id"];

export function areaLabel(id: string): string {
  return AREAS.find((a) => a.id === id)?.label ?? id;
}

export function isArea(id: unknown): id is AreaId {
  return typeof id === "string" && AREAS.some((a) => a.id === id);
}
