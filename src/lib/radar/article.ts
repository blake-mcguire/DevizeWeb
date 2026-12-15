import type { Candidate } from "./pipeline";
import { stripHtml } from "./pipeline";

/**
 * Stories with almost no text of their own (a Hacker News link, a "more…" teaser) get
 * the opening of the linked article, so Claude has something real to summarise. This
 * runs in `npm run radar:collect`, before Claude sees anything, and only for the
 * stories going to Claude. One plain GET per story, like a link preview: a page that
 * refuses, is slow, or isn't HTML is left as it was.
 */

export const ARTICLE_TIMEOUT_MS = 8_000;
const MAX_BYTES = 1_500_000;
const THIN = 280;
const HEADERS = {
  "User-Agent": "Mozilla/5.0 (compatible; RadarFeedReader/1.0)",
  Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.5",
};

const HN_META = /\s*Hacker News: \d+ points, \d+ comments\.$/;

function metaContent(html: string, name: string): string {
  const esc = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const a = html.match(new RegExp(`<meta[^>]+(?:name|property)=["']${esc}["'][^>]*content=["']([^"']*)["']`, "i"));
  const b = html.match(new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*(?:name|property)=["']${esc}["']`, "i"));
  return (a ?? b)?.[1] ?? "";
}

/** The page's description and first real paragraphs, as plain text. */
export function articleText(html: string, max = 1200): string {
  const description = stripHtml(metaContent(html, "og:description") || metaContent(html, "description") || metaContent(html, "twitter:description"), 400);
  const scope = html.match(/<article[\s\S]*?<\/article>/i)?.[0] ?? html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? html;
  const cleaned = scope.replace(/<(script|style|noscript|svg|nav|header|footer|aside|form|figure)\b[\s\S]*?<\/\1>/gi, " ");
  const paragraphs = [...cleaned.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => stripHtml(m[1], 2000)).filter((t) => t.length >= 60);
  let out = description;
  for (const p of paragraphs) {
    if (out.length >= max) break;
    if (out.includes(p.slice(0, 60))) continue;
    out = out ? `${out} ${p}` : p;
  }
  return out.length > max ? `${out.slice(0, max - 1).replace(/\s+\S*$/, "")}…` : out;
}

async function readCapped(res: Response): Promise<string> {
  if (!res.body) return "";
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (size < MAX_BYTES) {
    const { done, value } = await reader.read();
    if (done || !value) break;
    chunks.push(value);
    size += value.length;
  }
  await reader.cancel().catch(() => undefined);
  return Buffer.concat(chunks).toString("utf8");
}

export function isThin(c: Candidate): boolean {
  return c.excerpt.replace(HN_META, "").trim().length < THIN;
}

/** Fills in thin stories from their articles. Returns how many were filled. Never throws. */
export async function enrichExcerpts(candidates: Candidate[], fetchImpl: typeof fetch = fetch, concurrency = 6): Promise<number> {
  const queue = candidates.filter((c) => isThin(c) && /^https?:\/\//.test(c.link) && !c.link.startsWith("https://news.ycombinator.com/"));
  let filled = 0;
  async function worker() {
    for (let c = queue.shift(); c; c = queue.shift()) {
      try {
        const res = await fetchImpl(c.link, { headers: HEADERS, redirect: "follow", signal: AbortSignal.timeout(ARTICLE_TIMEOUT_MS), cache: "no-store" });
        if (!res.ok || !(res.headers.get("content-type") ?? "").includes("html")) {
          await res.body?.cancel().catch(() => undefined);
          continue;
        }
        const text = articleText(await readCapped(res));
        const own = c.excerpt.replace(HN_META, "").trim();
        if (text.length <= own.length) continue;
        const meta = c.excerpt.match(HN_META)?.[0].trim();
        c.excerpt = meta ? `${text} ${meta}` : text;
        filled++;
      } catch {
        // Unreachable, slow or odd: the story keeps the text it had.
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, queue.length) }, worker));
  return filled;
}
