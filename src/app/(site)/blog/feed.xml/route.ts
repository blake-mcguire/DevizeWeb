import { renderMarkdown } from "@/lib/blog/markdown";
import { getPublishedPosts } from "@/lib/blog/posts";
import { postUrl } from "@/lib/blog/schema";
import { absoluteUrl, AUTHOR, RESOURCES, SERIES } from "@/lib/site";

/**
 * The blog's own RSS 2.0 feed, /blog/feed.xml. Built with the site, from published
 * posts only (drafts never appear). Separate from the feeds the radar reads.
 */
export const dynamic = "force-static";

function esc(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function cdata(text: string): string {
  return `<![CDATA[${text.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;
}

function rfc822(day: string): string {
  // Noon UTC, so the day reads the same in every US time zone.
  return new Date(`${day}T12:00:00Z`).toUTCString();
}

export function GET() {
  const posts = getPublishedPosts().slice(0, 30);
  const self = absoluteUrl(`${SERIES.path}/feed.xml`);
  const items = posts
    .map((p) => {
      const url = postUrl(p.slug);
      return [
        "    <item>",
        `      <title>${esc(p.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${rfc822(p.date)}</pubDate>`,
        `      <dc:creator>${esc(AUTHOR.name)}</dc:creator>`,
        `      <description>${esc(p.description)}</description>`,
        `      <content:encoded>${cdata(renderMarkdown(p.body).html)}</content:encoded>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${esc(SERIES.name)}</title>
    <link>${absoluteUrl(RESOURCES.path)}</link>
    <description>${esc(SERIES.description)}</description>
    <language>en-us</language>
    <atom:link href="${self}" rel="self" type="application/rss+xml" />
${posts[0] ? `    <lastBuildDate>${rfc822(posts[0].updated || posts[0].date)}</lastBuildDate>\n` : ""}${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
