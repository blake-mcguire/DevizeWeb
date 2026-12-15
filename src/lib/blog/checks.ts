import { isValidSlug, unwrittenParts, type PostMeta } from "./frontmatter";
import { firstParagraph } from "./markdown";

/**
 * What the editor shows beside a post, and what the server re-checks before it
 * publishes. "blockers" stop a publish; "tips" are SEO advice and never do.
 * Pure functions: the editor runs them in the browser as Blake types.
 */

export type Check = { ok: boolean; label: string; detail?: string };

export function publishBlockers(slug: string, meta: PostMeta, body: string): string[] {
  const out: string[] = [];
  if (!isValidSlug(slug)) out.push("The URL slug may use only lowercase letters, numbers and hyphens.");
  if (/^draft-/.test(slug)) out.push('Give the post a real URL slug (it still starts with "draft-").');
  if (!meta.title) out.push("Add a title.");
  if (!meta.description) out.push("Add a meta description.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) out.push("The date must be YYYY-MM-DD.");
  if (meta.updated && !/^\d{4}-\d{2}-\d{2}$/.test(meta.updated)) out.push("The updated date must be YYYY-MM-DD or empty.");
  if (meta.heroImage && !meta.heroImage.startsWith("/")) out.push("The hero image must be a file on this site (upload it here).");
  if (meta.heroImage && !meta.heroAlt) out.push("Describe the hero image in its alt text.");
  if (!body.trim()) out.push("The post has no body.");
  const unwritten = unwrittenParts(meta, body);
  if (unwritten.length) out.push(`Still to write (✍): ${unwritten.join("; ")}.`);
  return out;
}

function includesWords(haystack: string, phrase: string): boolean {
  const h = haystack.toLowerCase();
  return phrase
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 2)
    .every((w) => h.includes(w));
}

export function seoChecks(slug: string, meta: PostMeta, body: string): Check[] {
  const kw = meta.keyword.includes("✍") ? "" : meta.keyword.trim();
  const h2s = body.split("\n").filter((l) => /^##\s/.test(l));
  const titleLen = meta.title.length;
  const descLen = meta.description.length;
  const intro = firstParagraph(body);
  const checks: Check[] = [
    { ok: titleLen >= 20 && titleLen <= 60, label: "Title is 20 to 60 characters", detail: `${titleLen} now` },
    { ok: descLen >= 120 && descLen <= 160, label: "Meta description is 120 to 160 characters", detail: `${descLen} now` },
    { ok: Boolean(kw), label: "A main keyword is set" },
  ];
  if (kw) {
    checks.push(
      { ok: includesWords(meta.title, kw), label: "Keyword is in the title" },
      { ok: includesWords(meta.description, kw), label: "Keyword is in the meta description" },
      { ok: includesWords(slug.replace(/-/g, " "), kw), label: "Keyword is in the URL slug" },
      { ok: includesWords(intro, kw), label: "Keyword is in the first paragraph" },
      { ok: h2s.some((h) => includesWords(h, kw)), label: "Keyword is in at least one H2" }
    );
  }
  checks.push(
    { ok: h2s.length >= 3, label: "At least three H2 sections (they build the table of contents)" },
    { ok: !/^#\s/m.test(body), label: "No extra H1 in the body (the title is the page's only H1)" },
    { ok: meta.tldr.length >= 2, label: "Two or more TL;DR points" },
    { ok: meta.sources.length > 0, label: "Sources are listed (they become citations)" },
    { ok: Boolean(meta.heroImage), label: "A hero image is set (optional, but it helps clicks)" },
    { ok: Boolean(meta.playbook.url), label: "The playbook resource has a link" }
  );
  return checks;
}

/**
 * The hard rule: no AI-written text goes into a published body. A draft started from
 * the radar remembers its digest; before it goes live, any sentence of that digest's AI
 * summaries found in the body is refused, so a pasted summary can't slip through.
 */
/** Everything the radar's Claude wrote about its stories: summaries and industry angles. */
export function radarAiText(stories: { title: string; summary: string; angles?: { industry: string; idea: string }[] }[]): { title: string; summary: string }[] {
  return stories.flatMap((c) => [
    { title: c.title, summary: c.summary },
    ...(c.angles ?? []).map((a) => ({ title: `${c.title} (angle for ${a.industry})`, summary: a.idea })),
  ]);
}

export function aiSummaryMatches(body: string, summaries: { title: string; summary: string }[]): string[] {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const text = norm(body);
  const hits: string[] = [];
  for (const item of summaries) {
    const sentences = item.summary.split(/(?<=[.!?])\s+/).map(norm).filter((s) => s.split(" ").length >= 8);
    if (sentences.some((s) => text.includes(s))) hits.push(item.title);
  }
  return hits;
}
