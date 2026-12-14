import type { MetadataRoute } from "next";
import { INDUSTRIES } from "@/lib/industries";

const SITE_URL = "https://www.devize.ai";

// Never list /a/<token>, /for/<slug> or /u/<t> here: those are private
// prospect pages (noindex, and disallowed in robots.ts). This sitemap is an
// explicit list, so they stay out.
// The articles section was unpublished on 2026-10-15 (it described the old
// offer); add its URLs back here when a new piece is published.
// The seven /services/ pages left this list on 30 Nov 2026 (Blake: keep them live but
// unlisted; the site sells one engagement, shown through case studies). /sample-audit left it on
// 1 Dec 2026 for the same reason (Blake: unlist it; it's the Google listing audit, not the offer).
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const marketing = [
    { path: "/", priority: 1.0 },
    { path: "/what-we-do", priority: 0.9 },
    { path: "/bottleneck", priority: 0.9 },
    { path: "/about", priority: 0.7 },
    { path: "/industries", priority: 0.8 },
    ...INDUSTRIES.map((i) => ({ path: `/industries/${i.slug}`, priority: 0.7 })),
  ];

  return [
    ...marketing.map((page) => ({
      url: `${SITE_URL}${page.path === "/" ? "/" : page.path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: page.priority,
    })),
    // Left out on purpose: /sms-consent and /terms/v1-2 (both noindex) and
    // /thanks (the no-JavaScript form confirmation).
    ...[
      { path: "/terms", updated: "2026-11-05" },
      { path: "/privacy", updated: "2026-11-05" },
      { path: "/sms-terms", updated: "2026-10-15" },
    ].map((page) => ({
      url: `${SITE_URL}${page.path}`,
      lastModified: new Date(page.updated),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
