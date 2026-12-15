import { XMLParser } from "fast-xml-parser";
import type { Source } from "./config";

/**
 * Fetching and reading the feeds. Lenient on purpose: some feeds the radar reads are
 * not valid XML (PYMNTS sends bare "&"), some are Atom, one redirects to FeedBurner.
 * Whatever goes wrong with one feed is caught and reported in its health line; it
 * never throws out of here.
 *
 * Hacker News is read through its own search service (hn.algolia.com, free, no key),
 * not RSS: the HN RSS feeds only cover the last day or two, and the radar needs the
 * whole week. A source whose url is on hn.algolia.com gets the week's window added.
 */

export type RawItem = {
  title: string;
  link: string;
  publishedAt: string | null;
  excerpt: string;
  /** Hacker News points, when the item comes from Hacker News. */
  points?: number;
};

export type FeedHealth = {
  name: string;
  url: string;
  type: Source["type"];
  ok: boolean;
  status: number | null;
  itemsFound: number;
  itemsInWindow: number;
  /** Of those, how many came from saved snapshots because the feed no longer shows them. */
  fromSnapshot: number;
  newest: string | null;
  stale: boolean;
  error: string | null;
  ms: number;
};

export const FEED_TIMEOUT_MS = 10_000;
export const STALE_DAYS = 30;

// A plain reader identity. Some sites turn away requests that send none.
const HEADERS = {
  "User-Agent": "Mozilla/5.0 (compatible; RadarFeedReader/1.0)",
  Accept: "application/rss+xml, application/atom+xml, application/xml;q=0.9, text/xml;q=0.9, */*;q=0.5",
};

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  textNodeName: "#text",
  parseTagValue: false,
  parseAttributeValue: false,
  trimValues: true,
  processEntities: true,
  htmlEntities: true,
  isArray: (name) => ["item", "entry", "link"].includes(name),
});

/** Escapes any "&" that doesn't start a real entity, so a sloppy feed still parses. */
export function repairXml(xml: string): string {
  return xml
    .replace(/^﻿/, "")
    .replace(/&(?!(?:[a-zA-Z][a-zA-Z0-9]{1,31}|#\d{1,7}|#x[0-9a-fA-F]{1,6});)/g, "&amp;")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");
}

function text(node: unknown): string {
  if (node === null || node === undefined) return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return text(node[0]);
  if (typeof node === "object") {
    const o = node as Record<string, unknown>;
    if ("#text" in o) return text(o["#text"]);
  }
  return "";
}

/** Atom has several <link> elements; the page is the one with rel="alternate" (or no rel). */
function atomLink(node: unknown): string {
  const links = Array.isArray(node) ? node : node ? [node] : [];
  const pick =
    links.find((l) => typeof l === "object" && l && ((l as Record<string, string>)["@_rel"] ?? "alternate") === "alternate") ?? links[0];
  if (!pick) return "";
  if (typeof pick === "string") return pick;
  return String((pick as Record<string, string>)["@_href"] ?? text(pick));
}

function rssLink(item: Record<string, unknown>): string {
  const links = Array.isArray(item.link) ? item.link : item.link ? [item.link] : [];
  for (const l of links) {
    const t = typeof l === "object" && l ? String((l as Record<string, string>)["@_href"] ?? text(l)) : text(l);
    if (/^https?:\/\//.test(t.trim())) return t.trim();
  }
  // Some feeds put the address only in a permalink guid.
  const guid = text(item.guid).trim();
  return /^https?:\/\//.test(guid) ? guid : "";
}

function toIso(value: string): string | null {
  if (!value) return null;
  const t = Date.parse(value.trim());
  return Number.isFinite(t) ? new Date(t).toISOString() : null;
}

export function parseFeed(xml: string): RawItem[] {
  const doc = parser.parse(repairXml(xml)) as Record<string, unknown>;
  const rss = (doc.rss as Record<string, unknown> | undefined)?.channel as Record<string, unknown> | undefined;
  const rdf = doc["rdf:RDF"] as Record<string, unknown> | undefined;
  const atom = doc.feed as Record<string, unknown> | undefined;

  if (rss || rdf) {
    const items = ((rss?.item ?? rdf?.item) as Record<string, unknown>[] | undefined) ?? [];
    return items.map((item) => ({
      title: text(item.title),
      link: rssLink(item),
      publishedAt: toIso(text(item.pubDate) || text(item["dc:date"]) || text(item.published) || text(item.updated)),
      excerpt: text(item.description) || text(item["content:encoded"]) || text(item.summary),
    }));
  }
  if (atom) {
    const entries = (atom.entry as Record<string, unknown>[] | undefined) ?? [];
    return entries.map((entry) => ({
      title: text(entry.title),
      link: atomLink(entry.link),
      publishedAt: toIso(text(entry.published) || text(entry.updated)),
      excerpt: text(entry.summary) || text(entry.content),
    }));
  }
  throw new Error("Not an RSS or Atom feed.");
}

type HnHit = {
  objectID: string;
  title?: string | null;
  url?: string | null;
  created_at?: string | null;
  points?: number | null;
  num_comments?: number | null;
  story_text?: string | null;
};

export function isHackerNewsSearch(url: string): boolean {
  try {
    return new URL(url).hostname === "hn.algolia.com";
  } catch {
    return false;
  }
}

/** The search url with the window's start added to its filters, and room for a week of stories. */
export function hackerNewsUrl(url: string, since: Date): string {
  const u = new URL(url);
  const filters = (u.searchParams.get("numericFilters") ?? "").split(",").filter((f) => f && !f.startsWith("created_at_i"));
  filters.push(`created_at_i>${Math.floor(since.getTime() / 1000)}`);
  u.searchParams.set("numericFilters", filters.join(","));
  if (!u.searchParams.has("hitsPerPage")) u.searchParams.set("hitsPerPage", "1000");
  return u.toString();
}

export function parseHackerNews(json: unknown): RawItem[] {
  const hits = ((json ?? {}) as { hits?: HnHit[] }).hits ?? [];
  return hits
    .filter((h) => h.title)
    .map((h) => {
      const discussion = `https://news.ycombinator.com/item?id=${h.objectID}`;
      const meta = `Hacker News: ${h.points ?? 0} points, ${h.num_comments ?? 0} comments.`;
      return {
        title: String(h.title),
        link: h.url || discussion,
        publishedAt: h.created_at ? new Date(h.created_at).toISOString() : null,
        excerpt: h.story_text ? `${h.story_text} ${meta}` : meta,
        points: h.points ?? 0,
      };
    });
}

export async function fetchFeed(
  source: Source,
  fetchImpl: typeof fetch = fetch,
  opts: { since?: Date } = {}
): Promise<{ items: RawItem[]; health: FeedHealth }> {
  const started = Date.now();
  const health: FeedHealth = {
    name: source.name,
    url: source.url,
    type: source.type,
    ok: false,
    status: null,
    itemsFound: 0,
    itemsInWindow: 0,
    fromSnapshot: 0,
    newest: null,
    stale: false,
    error: null,
    ms: 0,
  };
  try {
    const hn = isHackerNewsSearch(source.url);
    const url = hn ? hackerNewsUrl(source.url, opts.since ?? new Date(Date.now() - 8 * 86_400_000)) : source.url;
    const res = await fetchImpl(url, { headers: HEADERS, redirect: "follow", signal: AbortSignal.timeout(FEED_TIMEOUT_MS), cache: "no-store" });
    health.status = res.status;
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const items = (hn ? parseHackerNews(await res.json()) : parseFeed(await res.text())).filter((i) => i.title && i.link);
    health.ok = true;
    health.itemsFound = items.length;
    health.newest = items.reduce<string | null>((max, i) => (i.publishedAt && (!max || i.publishedAt > max) ? i.publishedAt : max), null);
    // A Hacker News search only asks for this week, so a quiet week (no Launch HN posts, say) is normal.
    health.stale = !hn && (!health.newest || Date.now() - Date.parse(health.newest) > STALE_DAYS * 86_400_000);
    if (!items.length && !hn) health.error = "The feed has no items.";
    return { items, health };
  } catch (error) {
    const e = error as Error;
    health.error = e.name === "TimeoutError" || e.name === "AbortError" ? `No answer in ${FEED_TIMEOUT_MS / 1000} seconds.` : e.message || String(e);
    return { items: [], health };
  } finally {
    health.ms = Date.now() - started;
  }
}
