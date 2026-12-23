import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { IndustryNav } from "@/components/hubs/industry-nav";
import { RoadmapCta } from "@/components/hubs/roadmap-cta";
import { ArrowLink, Container, Eyebrow } from "@/components/page-parts";
import { formatDate } from "@/lib/blog/format";
import { renderMarkdown } from "@/lib/blog/markdown";
import { breadcrumbSchema } from "@/lib/blog/schema";
import { faqAnswerHtml, getHub, getHubs, ideaHtml, showsFaq } from "@/lib/hubs/content";
import { areaLabel, hubIndustry, hubPath } from "@/lib/hubs/industries";
import { hubTitle } from "@/lib/hubs/model";
import { absoluteUrl, RESOURCES, SERIES, SITE } from "@/lib/site";

type Props = { params: Promise<{ industry: string }> };

/** Live hubs in production; every hub under `next dev`. Any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getHubs().map((h) => ({ industry: h.industry }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry } = await params;
  const hub = getHub(industry);
  if (!hub) return {};
  const title = hubTitle(hub);
  return {
    title,
    description: hub.meta.description,
    alternates: { canonical: hubPath(industry) },
    openGraph: { type: "website", url: hubPath(industry), title, description: hub.meta.description, siteName: SITE.brand, locale: SITE.locale },
    robots: hub.meta.draft ? { index: false, follow: false } : undefined,
  };
}

export default async function HubPage({ params }: Props) {
  const { industry } = await params;
  const hub = getHub(industry);
  const info = hubIndustry(industry);
  if (!hub || !info) notFound();
  const title = hubTitle(hub);
  // Live hubs only in production; under `next dev`, every industry, so the preview links them all.
  const others = getHubs().filter((h) => h.industry !== industry);
  const livePosts = new Set(hub.posts.map((p) => p.slug));
  const faq = hub.meta.faq.map((f) => ({ ...f, html: faqAnswerHtml(f.answer) }));

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: title,
      description: hub.meta.description,
      url: absoluteUrl(hubPath(industry)),
      publisher: { "@id": `${SITE.url}/#organization` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: hub.ideas.map((idea, i) => ({ "@type": "ListItem", position: i + 1, name: idea.meta.title, url: absoluteUrl(`${hubPath(industry)}#${idea.slug}`) })),
      },
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: RESOURCES.name, path: RESOURCES.path },
      { name: info.name, path: hubPath(industry) },
    ]),
    ...(faq.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.filter((f) => f.question && f.answer).map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.html } })),
          },
        ]
      : []),
  ];

  return (
    <>
      {hub.meta.draft && (
        <p className="bg-amber-100 px-5 py-2 text-center text-sm font-bold text-amber-900">
          Draft: you see this under next dev only. It is not on the live site.
          {!hub.written && (
            <>
              {" "}
              Nothing written yet:{" "}
              <a href={`/admin/hubs/${industry}`} className="underline">
                write the intro and ideas in the editor
              </a>
              .
            </>
          )}
        </p>
      )}

      {/* Blake, 15 Dec 2026: the blog and FAQ at the top, and the trade pages that share this hub. */}
      <IndustryNav hub={industry} current="blog" />

      <section className="bg-paper">
        <Container className="pb-10 pt-12 md:pb-14 md:pt-16">
          <Eyebrow>
            <Link href={RESOURCES.path} className="hover:underline">
              {RESOURCES.name}
            </Link>{" "}
            · {info.name}
          </Eyebrow>
          <h1 className="mt-3 max-w-4xl font-[family-name:var(--font-display)] text-[2.75rem] leading-[1.05] text-[var(--color-ink)] md:text-[4rem] md:leading-[1.03]">
            {title}
          </h1>
          <div className="post-prose mt-6 max-w-3xl text-[1.125rem]" dangerouslySetInnerHTML={{ __html: renderMarkdown(hub.intro).html }} />
        </Container>
      </section>

      <RoadmapCta hub={industry} business={info.business} variant="band" />

      <section aria-labelledby="ideas" className="bg-paper">
        <Container className="py-14 md:py-20">
          <h2 id="ideas" className="font-[family-name:var(--font-display)] text-[2rem] leading-tight text-[var(--color-ink)] md:text-[2.5rem]">
            Automation ideas for {info.audience}
          </h2>
          {/* A live hub has at least three ideas; an empty list only happens under `next dev`. */}
          {hub.ideas.length === 0 && <p className="mt-6 text-[var(--color-ink-muted)]">No ideas written yet.</p>}
          <ol className="mt-8 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] empty:hidden">
            {hub.ideas.map((idea) => (
              <li key={idea.slug} id={idea.slug} className="scroll-mt-28 py-9">
                <article className="max-w-3xl">
                  <h3 className="text-[1.5rem] font-extrabold leading-snug tracking-[-0.025em] text-[var(--color-ink)] md:text-[1.75rem]">
                    <a href={`#${idea.slug}`} className="hover:text-[var(--color-brand)]">
                      {idea.meta.title}
                    </a>
                  </h3>
                  <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
                    {idea.meta.draft && <span className="mr-2 font-bold text-amber-800">Private note (not on the live site)</span>}
                    {idea.meta.areas.length > 0 && <>Fixes: {idea.meta.areas.map(areaLabel).join(", ")} · </>}
                    <time dateTime={idea.meta.date}>{formatDate(idea.meta.date)}</time>
                  </p>
                  <div className="post-prose mt-4" dangerouslySetInnerHTML={{ __html: ideaHtml(idea) }} />
                  {idea.meta.post && livePosts.has(idea.meta.post) && (
                    <ArrowLink href={`${SERIES.path}/${idea.meta.post}`} className="mt-5" ariaLabel={`Read the article: ${hub.posts.find((p) => p.slug === idea.meta.post)?.title}`}>
                      Read the article: {hub.posts.find((p) => p.slug === idea.meta.post)?.title}
                    </ArrowLink>
                  )}
                </article>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {hub.posts.length > 0 && (
        <section aria-labelledby="articles" className="bg-paper">
          <Container className="pb-14 md:pb-20">
            <h2 id="articles" className="font-[family-name:var(--font-display)] text-[1.75rem] leading-tight text-[var(--color-ink)] md:text-[2.25rem]">
              Articles for {info.audience}
            </h2>
            <ul className="mt-6 space-y-5">
              {hub.posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`${SERIES.path}/${p.slug}`} className="text-[1.25rem] font-extrabold tracking-[-0.02em] text-[var(--color-ink)] hover:text-[var(--color-brand)]">
                    {p.title}
                  </Link>
                  {(p.dek || p.description) && <p className="mt-1 max-w-3xl text-[var(--color-ink-soft)]">{p.dek || p.description}</p>}
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {showsFaq(hub) && (
        <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-28 bg-paper">
          <Container className="pb-14 md:pb-20">
            {/* The questions and answers are Blake's (hub.md, written in /admin/hubs). Only the heading is ours. */}
            <h2 id="faq-heading" className="font-[family-name:var(--font-display)] text-[1.75rem] leading-tight text-[var(--color-ink)] md:text-[2.25rem]">
              FAQ for {info.audience}
            </h2>
            {faq.length === 0 ? (
              <p className="mt-6 text-[var(--color-ink-muted)]">
                No questions written yet.{" "}
                <a href={`/admin/hubs/${industry}`} className="underline">
                  Add them in the editor
                </a>
                .
              </p>
            ) : (
              <div className="mt-8 max-w-3xl divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                {faq.map((f, i) => (
                  <details key={i} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden">
                      <span className="text-[1.125rem] font-bold leading-snug text-[var(--color-ink)]">{f.question}</span>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[var(--color-brand)] text-[var(--color-brand)] transition-transform group-open:rotate-45"
                      >
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                        </svg>
                      </span>
                    </summary>
                    <div className="post-prose mt-4" dangerouslySetInnerHTML={{ __html: f.html }} />
                  </details>
                ))}
              </div>
            )}
          </Container>
        </section>
      )}

      <RoadmapCta hub={industry} business={info.business} variant="panel" />

      {others.length > 0 && (
        <section aria-label="Other industries" className="bg-paper">
          <Container className="py-12">
            <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-ink-muted)]">AI automation for other industries</p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {others.map((h) => (
                <li key={h.industry}>
                  <Link
                    href={hubPath(h.industry)}
                    className="inline-block rounded-full border border-[var(--color-border)] px-4 py-2 text-sm font-bold text-[var(--color-ink)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]"
                  >
                    {hubIndustry(h.industry)?.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <JsonLd data={schema} />
    </>
  );
}
