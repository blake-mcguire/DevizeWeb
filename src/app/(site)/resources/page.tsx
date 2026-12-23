import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { ArrowLink, Container, Eyebrow } from "@/components/page-parts";
import { ResourceBrowser, type BrowseIndustry, type BrowsePost } from "@/components/resources/resource-browser";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/blog/format";
import { readingMinutes } from "@/lib/blog/markdown";
import { getPosts } from "@/lib/blog/posts";
import { breadcrumbSchema, postUrl } from "@/lib/blog/schema";
import { getHubs } from "@/lib/hubs/content";
import { hubIndustry, hubPath } from "@/lib/hubs/industries";
import { hubTitle } from "@/lib/hubs/model";
import { QUIZ } from "@/lib/offer-copy";
import { RESOURCES, SERIES, SITE, absoluteUrl } from "@/lib/site";

/**
 * Resources (Blake, 15 Dec 2026): in place of the "AI Automation" menu and the /blog list. The
 * newest post's headline first, then every post with a filter by industry and a sort, then the
 * industry guides (the hubs), then the quiz (AI Readiness Assessment). Everything is read when the site is built;
 * drafts and draft hubs show under `next dev` only.
 */

export function generateMetadata(): Metadata {
  const empty = getPosts().length === 0 && getHubs().length === 0;
  return {
    title: RESOURCES.name,
    description: RESOURCES.description,
    alternates: { canonical: RESOURCES.path, types: { "application/rss+xml": `${SERIES.path}/feed.xml` } },
    openGraph: { type: "website", url: RESOURCES.path, title: `${RESOURCES.name} · ${SITE.brand}`, description: RESOURCES.description, siteName: SITE.brand, locale: SITE.locale },
    // Nothing to index until there's a post or a guide.
    robots: empty ? { index: false, follow: true } : undefined,
  };
}

export default function ResourcesPage() {
  const posts = getPosts();
  const hubs = getHubs();
  const [latest] = posts;
  const live = new Set(hubs.map((h) => h.industry));

  const browsePosts: BrowsePost[] = posts.map((p) => ({
    slug: p.slug,
    href: `${SERIES.path}/${p.slug}`,
    title: p.title,
    summary: p.dek || p.description,
    date: p.date,
    dateLabel: formatDate(p.date),
    minutes: readingMinutes(p.body),
    industries: p.industries.filter((slug) => hubIndustry(slug)),
  }));
  // The industries the posts are tagged with, in the hubs' own order.
  const tagged = new Set(browsePosts.flatMap((p) => p.industries));
  const industries: BrowseIndustry[] = [...tagged]
    .map((slug) => ({ slug, name: hubIndustry(slug)!.name, guide: live.has(slug) ? hubPath(slug) : null }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "@id": `${absoluteUrl(RESOURCES.path)}#blog`,
      name: SERIES.name,
      description: SERIES.description,
      url: absoluteUrl(RESOURCES.path),
      publisher: { "@id": `${SITE.url}/#organization` },
      blogPost: posts.slice(0, 20).map((p) => ({ "@type": "BlogPosting", headline: p.title, url: postUrl(p.slug), datePublished: p.date })),
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: RESOURCES.name, path: RESOURCES.path },
    ]),
  ];

  return (
    <>
      <section className="bg-paper">
        <Container className="pb-10 pt-12 md:pb-14 md:pt-16">
          <Eyebrow>{RESOURCES.name}</Eyebrow>
          <h1 className="mt-3 max-w-4xl font-[family-name:var(--font-display)] text-[2.75rem] leading-[1.05] text-[var(--color-ink)] md:text-[4.25rem] md:leading-[1.03]">
            {RESOURCES.title}
          </h1>
          <p className="mt-5 max-w-2xl text-[1.1875rem] leading-relaxed text-[var(--color-ink-soft)] md:text-[1.3125rem]">{RESOURCES.lead}</p>
          <p className="mt-3">
            <a href={`${SERIES.path}/feed.xml`} className="text-[0.9375rem] font-bold text-[var(--color-brand)] hover:underline">
              Follow {SERIES.name} by RSS
            </a>
          </p>
        </Container>
      </section>

      {latest && (
        <section aria-label="The latest post" className="on-navy slant bg-[var(--color-navy)]">
          <Container className="py-10 md:py-14">
            <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-lilac)]">
              Latest from {SERIES.name} · {formatDate(latest.date)}
            </p>
            <h2 className="mt-3 max-w-4xl font-[family-name:var(--font-display)] text-[2rem] leading-[1.08] md:text-[3rem]">
              <Link href={`${SERIES.path}/${latest.slug}`} className="hover:underline hover:decoration-2 hover:underline-offset-4">
                {latest.title}
              </Link>
            </h2>
            {(latest.dek || latest.description) && <p className="mt-4 max-w-3xl leading-relaxed text-white/85">{latest.dek || latest.description}</p>}
            <ArrowLink href={`${SERIES.path}/${latest.slug}`} tone="light" className="mt-7" ariaLabel={`Read: ${latest.title}`}>
              Read the latest
            </ArrowLink>
          </Container>
        </section>
      )}

      <section id="posts" aria-label="Every post" className="bg-paper">
        <Container className="py-14 md:py-20">
          <h2 className="font-[family-name:var(--font-display)] text-[1.75rem] leading-tight text-[var(--color-ink)] md:text-[2.25rem]">Browse by industry</h2>
          <div className="mt-8">
            {posts.length ? (
              <ResourceBrowser posts={browsePosts} industries={industries} />
            ) : (
              <p className="max-w-2xl rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-6 text-[var(--color-ink-soft)]">
                The first issue of {SERIES.name} is on its way. Follow by RSS to get it when it lands.
              </p>
            )}
          </div>
        </Container>
      </section>

      {hubs.length > 0 && (
        <section id="guides" aria-labelledby="guides-heading" className="bg-[var(--color-surface-raised)]">
          <Container className="py-14 md:py-20">
            <h2 id="guides-heading" className="font-[family-name:var(--font-display)] text-[1.75rem] leading-tight text-[var(--color-ink)] md:text-[2.25rem]">
              Industry guides
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-[var(--color-ink-soft)]">Automation ideas for each industry, answers to the questions owners ask, and every post written for it.</p>
            <ul className="mt-8 grid gap-x-10 gap-y-8 border-t border-[var(--color-border)] pt-8 md:grid-cols-2 lg:grid-cols-3">
              {hubs.map((h) => {
                const info = hubIndustry(h.industry)!;
                return (
                  <li key={h.industry} className="min-w-0">
                    <h3 className="text-[1.375rem] font-extrabold tracking-[-0.02em] text-[var(--color-ink)]">
                      <Link href={hubPath(h.industry)} className="hover:text-[var(--color-brand)]">
                        {info.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-[var(--color-ink-soft)]">
                      {hubTitle(h)} · {h.ideas.length} idea{h.ideas.length === 1 ? "" : "s"}
                    </p>
                    <ArrowLink href={hubPath(h.industry)} className="mt-4" ariaLabel={`Open ${hubTitle(h)}`}>
                      Open the guide
                    </ArrowLink>
                  </li>
                );
              })}
            </ul>
          </Container>
        </section>
      )}

      <section aria-label={QUIZ.short} className="bg-paper">
        <Container className="py-16 md:py-24">
          <div className="on-navy flex flex-col gap-6 bg-[var(--color-panel)] px-6 py-8 md:flex-row md:items-center md:justify-between md:gap-12 md:px-10 md:py-10">
            <p className="max-w-3xl font-[family-name:var(--font-display)] text-[1.75rem] leading-tight text-white md:text-[2.25rem]">
              Want to see where AI fits in your business? Get your AI Readiness Assessment, free.
            </p>
            <Button href={QUIZ.href} variant="white" className="shrink-0 self-start md:self-auto">
              {QUIZ.short}
            </Button>
          </div>
        </Container>
      </section>

      <JsonLd data={schema} />
    </>
  );
}
