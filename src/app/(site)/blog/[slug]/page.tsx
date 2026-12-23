import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostArticle } from "@/components/blog/post-article";
import { getPost, getPosts, lastModified, previousPost } from "@/lib/blog/posts";
import { Container } from "@/components/page-parts";
import { getHubs } from "@/lib/hubs/content";
import { hubIndustry, hubPath } from "@/lib/hubs/industries";
import { AUTHOR, SERIES } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

/** Every post is built ahead of time from content/blog/. Any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const path = `${SERIES.path}/${post.slug}`;
  // The share image is the branded card at /blog/<slug>/og.png (og.png/route.tsx).
  const image = { url: `${path}/og.png`, width: 1200, height: 630, alt: post.title };
  return {
    // absolute: the post's own headline is already written for search, so no " · Devize".
    title: { absolute: post.title },
    description: post.description,
    keywords: post.keyword ? [post.keyword] : undefined,
    authors: [{ name: AUTHOR.name, url: "/about" }],
    alternates: { canonical: path, types: { "application/rss+xml": `${SERIES.path}/feed.xml` } },
    openGraph: {
      type: "article",
      url: path,
      title: post.title,
      description: post.description,
      siteName: "Devize",
      locale: "en_US",
      publishedTime: post.date,
      modifiedTime: lastModified(post),
      authors: [AUTHOR.name],
      section: SERIES.name,
      tags: post.keyword ? [post.keyword] : undefined,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, images: [image] },
    robots: post.draft ? { index: false, follow: false } : undefined,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const previous = previousPost(slug);
  return (
    <>
      {post.draft && (
        <p className="bg-amber-100 px-5 py-2 text-center text-sm font-bold text-amber-900">Draft: you see this under next dev only. It is not on the live site.</p>
      )}
      <PostArticle post={post} previous={previous ? { slug: previous.slug, title: previous.title } : undefined} />
      <HubLinks industries={post.industries} />
    </>
  );
}

/** The spoke-to-hub link: every industry hub this post is tagged with, once that hub is live. */
function HubLinks({ industries }: { industries: string[] }) {
  const hubs = getHubs().filter((h) => industries.includes(h.industry));
  if (!hubs.length) return null;
  return (
    <aside aria-label="More for your industry" className="no-print bg-paper">
      <Container className="pb-14">
        <div className="max-w-3xl border-t border-[var(--color-border)] pt-8">
          <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-ink-muted)]">More for your industry</p>
          <ul className="mt-3 space-y-2">
            {hubs.map((h) => (
              <li key={h.industry}>
                <a href={hubPath(h.industry)} className="text-[1.125rem] font-bold text-[var(--color-brand)] hover:underline">
                  AI automation ideas for {hubIndustry(h.industry)?.audience}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </aside>
  );
}
