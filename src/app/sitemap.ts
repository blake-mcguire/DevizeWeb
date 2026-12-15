import type { MetadataRoute } from "next";
import { getPublishedPosts, lastModified } from "@/lib/blog/posts";
import { getPublishedHubs } from "@/lib/hubs/content";
import { hubPath } from "@/lib/hubs/industries";
import { RESOURCES } from "@/lib/site";
import { INDUSTRIES } from "@/lib/industries";

const SITE_URL = "https://www.devize.ai";

// Never list /a/<token>, /for/<slug> or /u/<t> here: those are private
// prospect pages (noindex, and disallowed in robots.ts). This sitemap is an
// explicit list, so they stay out.
// The articles section was unpublished on 2026-10-15 (it described the old
// offer). The blog (/blog, "The SMB AI Brief") replaced it on 2026-12-14: every
// published post is listed with its own date; drafts never are. Its list moved to
// /resources on 2026-12-15.
// The seven /services/ pages left this list on 30 Nov 2026 (Blake: keep them live but
// unlisted; the site sells one engagement, shown through case studies). /sample-audit left it on
// 1 Dec 2026 for the same reason (Blake: unlist it; it's the Google listing audit, not the offer).
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const marketing = [
    { path: "/", priority: 1.0 },
    { path: "/what-we-do", priority: 0.9 },
    // 15 Dec 2026: the flagship offer's own page.
    { path: "/ai-profit-sprint", priority: 0.9 },
    { path: "/bottleneck", priority: 0.9 },
    { path: "/about", priority: 0.7 },
    { path: "/industries", priority: 0.8 },
    ...INDUSTRIES.map((i) => ({
      path: `/industries/${i.slug}`,
      priority: 0.7,
    })),
  ];

  // 15 Dec 2026: the posts and the hubs are listed on Resources (/blog and /ai-automation redirect
  // there), so it's listed once either has something live, dated by the latest change.
  const posts = getPublishedPosts();
  const hubs = getPublishedHubs();
  const latest = [...posts.map((p) => lastModified(p)), ...hubs.map((h) => h.lastModified)].filter(Boolean).sort().at(-1);
  const resources =
    posts.length || hubs.length
      ? [
          {
            url: `${SITE_URL}${RESOURCES.path}`,
            lastModified: latest ? new Date(latest) : now,
            changeFrequency: "weekly" as const,
            priority: 0.8,
          },
        ]
      : [];
  const blog = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(lastModified(post)),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // The industry hubs (/ai-automation/<industry>), once live, each dated by its latest change.
  const hubPages = hubs.map((h) => ({
    url: `${SITE_URL}${hubPath(h.industry)}`,
    lastModified: h.lastModified ? new Date(h.lastModified) : now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    ...marketing.map((page) => ({
      url: `${SITE_URL}${page.path === "/" ? "/" : page.path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: page.priority,
    })),
    ...resources,
    ...blog,
    ...hubPages,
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
