import { absoluteUrl, AUTHOR, RESOURCES, SERIES, SITE } from "@/lib/site";
import type { PostMeta } from "./frontmatter";

/**
 * Structured data for a post: BlogPosting and BreadcrumbList, the two types Google's
 * Rich Results Test reads on an article. The publisher points at the organization the
 * home page already describes (#organization), with its name and logo repeated so the
 * post stands on its own.
 */

type PostLike = PostMeta & { slug: string };

export function postUrl(slug: string): string {
  return absoluteUrl(`${SERIES.path}/${slug}`);
}

export function postImage(post: PostLike): string {
  return post.heroImage ? absoluteUrl(post.heroImage) : `${postUrl(post.slug)}/og.png`;
}

export function blogPostingSchema(post: PostLike, wordCount: number) {
  const url = postUrl(post.slug);
  const author: Record<string, unknown> = {
    "@type": "Person",
    name: AUTHOR.name,
    url: absoluteUrl("/about"),
    image: absoluteUrl(AUTHOR.photo),
  };
  if (AUTHOR.linkedin) author.sameAs = [AUTHOR.linkedin];

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline: post.title,
    description: post.description,
    image: [postImage(post)],
    datePublished: post.date,
    dateModified: post.updated && post.updated > post.date ? post.updated : post.date,
    author,
    publisher: {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.brand,
      url: SITE.url,
      logo: { "@type": "ImageObject", url: absoluteUrl(SITE.logo) },
    },
    isPartOf: {
      "@type": "Blog",
      // The posts are listed on Resources since 15 Dec 2026, so the Blog lives there.
      "@id": `${absoluteUrl(RESOURCES.path)}#blog`,
      name: SERIES.name,
      url: absoluteUrl(RESOURCES.path),
    },
    ...(post.keyword ? { keywords: post.keyword } : {}),
    ...(post.sources.length ? { citation: post.sources.map((s) => s.url) } : {}),
    wordCount,
    inLanguage: "en-US",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
