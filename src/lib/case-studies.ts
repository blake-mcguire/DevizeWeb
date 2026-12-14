/**
 * Case studies (Blake, 30 Nov 2026): "I will instead use case studies to show the increase and
 * amount of time saved." They stand in for a list of services: what we build is bespoke to each
 * business, so the proof is what changed in real ones. They show on the home page, on What We
 * Do and, filtered by `industry`, on that trade's page.
 *
 * THIS IS THE ONE PLACE ON THE SITE THAT MAY CLAIM A CLIENT OR A RESULT, so every entry must be:
 *   - a real client who has agreed in writing to be shown, named exactly as they agreed (by
 *     name, or described, like "A 12-person HVAC company near Houston");
 *   - measured, not estimated: each before and after comes from the same time tracking
 *     (HOW_WE_DO_IT in src/lib/offer-copy.ts), with the period each covers in `measured`;
 *   - honest about how typical it is. The FTC's endorsement rules expect a result shown in an ad
 *     to be one people can generally expect, or the page to say clearly that it isn't.
 *     TODO(Blake): have counsel read the first one before it goes up.
 *
 * Nothing renders while a list is empty: no placeholder, no "coming soon", no invented example.
 */

export type CaseStudy = {
  /** Unique and URL-safe: the card's anchor is #case-<id>. */
  id: string;
  /** The trade page it also appears on: a slug from INDUSTRIES in src/lib/industries.ts. */
  industry: string;
  /** How the client is named, exactly as they agreed. */
  client: string;
  /** One sentence: what was holding the business back, found in the diagnosis. */
  constraint: string;
  /** What we implemented and now manage, a few short items. */
  automated: string[];
  /** The measured change, each with its before and after, e.g. "Owner's hours on quotes a week". */
  results: { label: string; before: string; after: string }[];
  /** How and when it was measured, e.g. "Hours a week from the same tracking, 8 weeks after launch." */
  measured: string;
  /** Optional, word for word, with the client's sign-off on the wording and the name. */
  quote?: { text: string; who: string };
};

export const CASE_STUDIES: CaseStudy[] = [];

/** Every case study, or only one trade's. */
export function caseStudiesFor(industry?: string): CaseStudy[] {
  return industry ? CASE_STUDIES.filter((c) => c.industry === industry) : CASE_STUDIES;
}
