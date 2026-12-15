import { parse as parseYaml, stringify as stringifyYaml } from "yaml";

/**
 * A post file is YAML frontmatter between two "---" lines, then the Markdown body.
 * This reads and writes that shape and normalises the fields, so the public pages,
 * the admin editor and the radar's "start a post" action all agree on one model.
 *
 * No server-only imports here: the editor uses the same rules in the browser.
 */

export type PostSource = { name: string; title: string; url: string };
export type Playbook = { title: string; url: string; label: string };

export type PostMeta = {
  title: string;
  description: string;
  /** YYYY-MM-DD. The publish date. */
  date: string;
  /** YYYY-MM-DD, or empty. Set when a live post is changed. */
  updated: string;
  keyword: string;
  /** The industry hubs this post belongs to (slugs from src/lib/hubs/industries.ts). */
  industries: string[];
  /** A path under public/ (e.g. /blog/my-post/hero.jpg), or empty. */
  heroImage: string;
  heroAlt: string;
  /** The one-line subhead under the H1. */
  dek: string;
  draft: boolean;
  tldr: string[];
  sources: PostSource[];
  playbook: Playbook;
  /**
   * Internal: the radar digest a draft was started from (YYYY-MM-DD). Publishing checks
   * the body against that digest's AI summaries so none of them goes live. Never shown.
   */
  radarDigest: string;
};

export const PROMPT_MARK = "✍";

function str(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (value instanceof Date) return isoDate(value);
  return String(value).trim();
}

/** A YAML date (unquoted 2026-12-14) parses to a Date; keep it as the plain day. */
export function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function normalizeMeta(raw: Record<string, unknown>): PostMeta {
  const playbook = (raw.playbook && typeof raw.playbook === "object" ? raw.playbook : {}) as Record<string, unknown>;
  const sources = Array.isArray(raw.sources) ? raw.sources : [];
  const tldr = Array.isArray(raw.tldr) ? raw.tldr : [];
  const industries = Array.isArray(raw.industries) ? raw.industries : [];
  return {
    title: str(raw.title),
    description: str(raw.description),
    date: str(raw.date),
    updated: str(raw.updated),
    keyword: str(raw.keyword),
    industries: [...new Set(industries.map(str).filter((s) => /^[a-z0-9-]+$/.test(s)))],
    heroImage: str(raw.heroImage),
    heroAlt: str(raw.heroAlt),
    dek: str(raw.dek),
    // Anything but an explicit false is a draft: a typo never publishes a post.
    draft: raw.draft !== false,
    tldr: tldr.map(str).filter(Boolean),
    sources: sources
      .filter((s): s is Record<string, unknown> => Boolean(s) && typeof s === "object")
      .map((s) => ({ name: str(s.name), title: str(s.title), url: str(s.url) }))
      .filter((s) => s.url),
    playbook: { title: str(playbook.title), url: str(playbook.url), label: str(playbook.label) },
    radarDigest: str(raw.radarDigest),
  };
}

export function parsePostFile(text: string): { meta: PostMeta; body: string } {
  const src = text.replace(/^﻿/, "").replace(/\r\n?/g, "\n");
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(src);
  if (!match) return { meta: normalizeMeta({}), body: src.trim() };
  const data = parseYaml(match[1]) ?? {};
  if (typeof data !== "object" || Array.isArray(data)) throw new Error("The frontmatter is not a list of fields.");
  return { meta: normalizeMeta(data as Record<string, unknown>), body: match[2].replace(/^\n+/, "").replace(/\s+$/, "") };
}

/** Field order in the file, so a saved post reads the same way every time. */
const ORDER: (keyof PostMeta)[] = [
  "title",
  "description",
  "date",
  "updated",
  "keyword",
  "industries",
  "dek",
  "heroImage",
  "heroAlt",
  "draft",
  "tldr",
  "sources",
  "playbook",
  "radarDigest",
];

export function serializePostFile(meta: PostMeta, body: string): string {
  const out: Record<string, unknown> = {};
  for (const key of ORDER) {
    const value = meta[key];
    // radarDigest only matters while it has a value.
    if (key === "radarDigest" && !value) continue;
    if (key === "industries" && !(value as string[]).length) continue;
    out[key] = value;
  }
  const yaml = stringifyYaml(out, { lineWidth: 0, defaultStringType: "QUOTE_DOUBLE", defaultKeyType: "PLAIN" });
  return `---\n${yaml}---\n\n${body.trim()}\n`;
}

/** Lowercase words and hyphens only, as in a URL. */
export function slugify(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && slug.length <= 80 && !slug.startsWith("_");
}

/**
 * Every place that still holds a ✍ prompt, in words Blake can act on. Publishing is
 * refused while this list is not empty: a prompt is a section he has not written yet.
 */
export function unwrittenParts(meta: PostMeta, body: string): string[] {
  const found: string[] = [];
  const fields: [string, string][] = [
    ["Title", meta.title],
    ["Meta description", meta.description],
    ["Keyword", meta.keyword],
    ["Subhead", meta.dek],
    ["Hero alt text", meta.heroAlt],
    ["Playbook title", meta.playbook.title],
    ["Playbook button label", meta.playbook.label],
  ];
  for (const [label, value] of fields) if (value.includes(PROMPT_MARK)) found.push(label);
  meta.tldr.forEach((line, i) => {
    if (line.includes(PROMPT_MARK)) found.push(`TL;DR point ${i + 1}`);
  });

  let section = "Intro";
  for (const line of body.split("\n")) {
    const heading = /^(#{2,3})\s+(.*)$/.exec(line);
    if (heading) {
      const text = heading[2].replace(PROMPT_MARK, "").trim();
      if (heading[1] === "##") section = text || "Untitled section";
      else section = `${section.split(" › ")[0]} › ${text}`;
      if (heading[2].includes(PROMPT_MARK)) found.push(`Heading: ${text || "(empty)"}`);
      continue;
    }
    if (line.includes(PROMPT_MARK)) found.push(section);
  }
  return [...new Set(found)];
}
