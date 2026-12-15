import { parse as parseYaml, stringify as stringifyYaml } from "yaml";
import { isoDate } from "@/lib/blog/frontmatter";
import { hubIndustry, isArea, type AreaId } from "./industries";

/**
 * The files behind an industry hub, all written by Blake (the no-AI-text rule of the
 * blog applies here too):
 *
 *   content/hubs/<industry>/hub.md            the page: title, meta description, live or
 *                                             not, the FAQ, and the intro as the Markdown body
 *   content/hubs/<industry>/ideas/<slug>.md   one automation idea each: a title, the
 *                                             areas it fixes, private or on the page,
 *                                             and the idea itself as the Markdown body
 *
 * A private idea (draft: true) is a note on Blake's Mac and never goes to GitHub unless
 * it was public before. A hub shows on the site once it is published (draft: false).
 *
 * No server-only imports: the admin editor uses these rules in the browser.
 */

export const HUBS_DIR = "content/hubs";

export type HubMeta = {
  /** The page's H1 and its title in search results. Empty means the default. */
  title: string;
  description: string;
  draft: boolean;
  /** YYYY-MM-DD: first published, and last changed while live. */
  date: string;
  updated: string;
  /**
   * The industry's FAQ (Blake, 15 Dec 2026: each industry has "their blog and FAQ"). Blake's
   * questions and answers, in his order. Saved and published with the page, never written by
   * Claude. The industry pages, the Industries page and the blog link to it.
   */
  faq: FaqItem[];
};

/** One FAQ entry. The answer is Markdown, so it can carry a link. */
export type FaqItem = { question: string; answer: string };

export type IdeaMeta = {
  title: string;
  /** YYYY-MM-DD the idea was first written down, and last changed. */
  date: string;
  updated: string;
  /** true: a private note. false: shown on the hub (once the hub is live). */
  draft: boolean;
  areas: AreaId[];
  /** Optional: the slug of the blog post that goes deep on this idea. */
  post: string;
};

export type Hub = { industry: string; meta: HubMeta; intro: string };
export type Idea = { industry: string; slug: string; meta: IdeaMeta; body: string };

export function hubFilePath(industry: string): string {
  return `${HUBS_DIR}/${industry}/hub.md`;
}

export function ideaDir(industry: string): string {
  return `${HUBS_DIR}/${industry}/ideas`;
}

export function ideaFilePath(industry: string, slug: string): string {
  return `${ideaDir(industry)}/${slug}.md`;
}

export function defaultHubTitle(industry: string): string {
  const i = hubIndustry(industry);
  return i ? `AI automation for ${i.audience}` : "AI automation";
}

/** The title the page prints: Blake's, or the default while he has set none. */
export function hubTitle(hub: Pick<Hub, "industry" | "meta">): string {
  return hub.meta.title || defaultHubTitle(hub.industry);
}

function str(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (value instanceof Date) return isoDate(value);
  return String(value).trim();
}

function splitFile(text: string): { data: Record<string, unknown>; body: string } {
  const src = text.replace(/^﻿/, "").replace(/\r\n?/g, "\n");
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(src);
  if (!match) return { data: {}, body: src.trim() };
  const data = parseYaml(match[1]) ?? {};
  if (typeof data !== "object" || Array.isArray(data)) throw new Error("The frontmatter is not a list of fields.");
  return { data: data as Record<string, unknown>, body: match[2].replace(/^\n+/, "").replace(/\s+$/, "") };
}

function joinFile(data: Record<string, unknown>, body: string): string {
  const yaml = stringifyYaml(data, { lineWidth: 0, defaultStringType: "QUOTE_DOUBLE", defaultKeyType: "PLAIN" });
  return `---\n${yaml}---\n\n${body.trim()}\n`;
}

/** Rows with neither a question nor an answer are dropped; a half-written row is kept, and blocks going live. */
export function normalizeFaq(raw: unknown): FaqItem[] {
  if (!Array.isArray(raw)) return [];
  const out: FaqItem[] = [];
  for (const row of raw) {
    if (!row || typeof row !== "object") continue;
    const r = row as Record<string, unknown>;
    const item = { question: str(r.question), answer: str(r.answer).replace(/\r\n?/g, "\n") };
    if (item.question || item.answer) out.push(item);
  }
  return out;
}

export function normalizeHubMeta(raw: Record<string, unknown>): HubMeta {
  return {
    title: str(raw.title),
    description: str(raw.description),
    // Anything but an explicit false is a draft: a typo never publishes a page.
    draft: raw.draft !== false,
    date: str(raw.date),
    updated: str(raw.updated),
    faq: normalizeFaq(raw.faq),
  };
}

export function normalizeIdeaMeta(raw: Record<string, unknown>): IdeaMeta {
  const areas = Array.isArray(raw.areas) ? raw.areas.map(str).filter(isArea) : [];
  return {
    title: str(raw.title),
    date: str(raw.date),
    updated: str(raw.updated),
    draft: raw.draft !== false,
    areas: [...new Set(areas)],
    post: str(raw.post),
  };
}

export function parseHubFile(industry: string, text: string): Hub {
  const { data, body } = splitFile(text);
  return { industry, meta: normalizeHubMeta(data), intro: body };
}

export function serializeHubFile(meta: HubMeta, intro: string): string {
  const faq = normalizeFaq(meta.faq);
  return joinFile({ title: meta.title, description: meta.description, draft: meta.draft, date: meta.date, updated: meta.updated, ...(faq.length ? { faq } : {}) }, intro);
}

export function parseIdeaFile(industry: string, slug: string, text: string): Idea {
  const { data, body } = splitFile(text);
  return { industry, slug, meta: normalizeIdeaMeta(data), body };
}

export function serializeIdeaFile(meta: IdeaMeta, body: string): string {
  return joinFile({ title: meta.title, date: meta.date, updated: meta.updated, draft: meta.draft, areas: meta.areas, post: meta.post }, body);
}

export function wordCount(text: string): number {
  return text.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
}

export const MIN_PUBLIC_IDEAS = 3;
export const MIN_INTRO_WORDS = 30;
export const MIN_IDEA_WORDS = 20;

/** Why an idea can't be shown on its hub yet. Private notes can be anything. */
export function ideaBlockers(meta: IdeaMeta, body: string): string[] {
  if (meta.draft) return meta.title || body.trim() ? [] : ["Write something first."];
  const out: string[] = [];
  if (meta.title.length < 5) out.push("Give the idea a title.");
  if (wordCount(body) < MIN_IDEA_WORDS) out.push(`Describe the idea in at least ${MIN_IDEA_WORDS} words: the problem, what the automation does, and what it plugs into.`);
  return out;
}

/** Why a hub can't go live yet: a thin page is worse for search than no page. */
export function hubBlockers(meta: HubMeta, intro: string, publicIdeas: number): string[] {
  const out: string[] = [];
  if (wordCount(intro) < MIN_INTRO_WORDS) out.push(`Write the intro (at least ${MIN_INTRO_WORDS} words): who this page is for and where their time goes.`);
  if (!meta.description) out.push("Write the meta description (what Google shows under the title).");
  if (publicIdeas < MIN_PUBLIC_IDEAS) out.push(`Show at least ${MIN_PUBLIC_IDEAS} ideas on the page (${publicIdeas} now). Untick "Private" on the ones that are ready.`);
  out.push(...faqBlockers(meta.faq ?? []));
  return out;
}

/** The FAQ is optional, but every question on the page needs its answer. */
export function faqBlockers(faq: FaqItem[]): string[] {
  const out: string[] = [];
  faq.forEach((f, i) => {
    if (!f.question.trim() && !f.answer.trim()) return;
    if (!f.question.trim()) out.push(`FAQ ${i + 1}: write the question, or remove the row.`);
    else if (!f.answer.trim()) out.push(`FAQ "${f.question}": write the answer, or remove the row.`);
  });
  return out;
}

/** Advice, not blockers: the same lengths the blog editor checks. */
export function hubChecks(hub: Pick<Hub, "industry" | "meta">): { ok: boolean; label: string; detail: string }[] {
  const t = hubTitle(hub).length;
  const d = hub.meta.description.length;
  return [
    { ok: t >= 20 && t <= 60, label: "Title is 20 to 60 characters", detail: `${t} now` },
    { ok: d >= 120 && d <= 160, label: "Meta description is 120 to 160 characters", detail: `${d} now` },
  ];
}
