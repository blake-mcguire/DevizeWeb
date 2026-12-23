import "server-only";

import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { getPosts, showDrafts, type Post } from "@/lib/blog/posts";
import { renderMarkdown } from "@/lib/blog/markdown";
import { HUB_INDUSTRIES } from "./industries";
import { HUBS_DIR, normalizeHubMeta, parseHubFile, parseIdeaFile, type Hub, type Idea } from "./model";

/**
 * What the public site prints for the industry hubs, read from content/hubs when the
 * site is built. As with the blog: a draft hub or a private idea shows under `next dev`
 * so Blake can look at it, and never in a production build. Under `next dev` every
 * industry has a page, even with nothing written yet (Blake, 14 Dec 2026: "put all of
 * the pages on there"), so he can see each one before he writes it.
 */

function readHub(industry: string): Hub | null {
  const file = path.join(process.cwd(), HUBS_DIR, industry, "hub.md");
  if (!existsSync(file)) return null;
  try {
    return parseHubFile(industry, readFileSync(file, "utf8"));
  } catch (error) {
    console.error(`[hubs] Skipped ${industry}/hub.md: ${(error as Error).message}`);
    return null;
  }
}

function readIdeas(industry: string): Idea[] {
  const dir = path.join(process.cwd(), HUBS_DIR, industry, "ideas");
  if (!existsSync(dir)) return [];
  const ideas: Idea[] = [];
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".md") || file.startsWith("_")) continue;
    try {
      ideas.push(parseIdeaFile(industry, file.slice(0, -3), readFileSync(path.join(dir, file), "utf8")));
    } catch (error) {
      console.error(`[hubs] Skipped ${industry}/ideas/${file}: ${(error as Error).message}`);
    }
  }
  return ideas;
}

export type LiveHub = Hub & { ideas: Idea[]; posts: Post[]; lastModified: string; written: boolean };

/** The hubs the site prints (live ones; every hub under `next dev`, written or not), in menu order. */
export function getHubs(): LiveHub[] {
  const drafts = showDrafts();
  const posts = getPosts();
  const hubs: LiveHub[] = [];
  for (const { slug } of HUB_INDUSTRIES) {
    const file = readHub(slug);
    if (!file && !drafts) continue;
    // Under `next dev` an industry with no file yet gets an empty draft page.
    const hub = file ?? { industry: slug, meta: normalizeHubMeta({}), intro: "" };
    if (hub.meta.draft && !drafts) continue;
    const ideas = readIdeas(slug)
      .filter((i) => drafts || !i.meta.draft)
      .sort((a, b) => b.meta.date.localeCompare(a.meta.date) || a.slug.localeCompare(b.slug));
    const tagged = posts.filter((p) => p.industries.includes(slug));
    const dates = [hub.meta.updated, hub.meta.date, ...ideas.map((i) => i.meta.updated || i.meta.date)].filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d));
    hubs.push({ ...hub, ideas, posts: tagged, lastModified: dates.sort().at(-1) ?? "", written: Boolean(file) });
  }
  return hubs;
}

export function getHub(industry: string): LiveHub | undefined {
  return getHubs().find((h) => h.industry === industry);
}

/** Live hubs only, whatever the environment: the sitemap uses these. */
export function getPublishedHubs(): LiveHub[] {
  return getHubs().filter((h) => !h.meta.draft);
}

export function ideaHtml(idea: Idea): string {
  return renderMarkdown(idea.body).html;
}

/** An FAQ answer as HTML: Blake writes it in Markdown, so a link works. */
export function faqAnswerHtml(answer: string): string {
  return renderMarkdown(answer).html;
}

/**
 * Whether the hub prints its FAQ, and so whether anything links to it: once Blake has written
 * a question, and always under `next dev`, where an empty one says to write it.
 */
export function showsFaq(hub: LiveHub): boolean {
  return hub.meta.faq.length > 0 || showDrafts();
}
