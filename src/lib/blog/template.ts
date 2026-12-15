import { PROMPT_MARK, parsePostFile, serializePostFile, type PostSource } from "./frontmatter";

/**
 * "Start post from selected" on the radar page. It copies content/blog/_template.md
 * into a new draft and fills in only what the hard rule allows:
 *
 *  - frontmatter: today's date, draft: true, the picked items under `sources`, and
 *    which digest they came from;
 *  - one story section per picked item, headed with the item's own feed title behind a
 *    ✍ (so it can't go live until Blake rewrites or keeps it) and a Source line.
 *
 * Every body paragraph stays the template's ✍ prompt. The radar's AI summaries are
 * never passed in here, so they cannot end up in a post body.
 */

export type DraftItem = { title: string; source: string; url: string };

const STORY_HEADING = /^##\s+✍\s*Story\s+\d+\s+headline\s*$/i;

/** Markdown and HTML characters in a feed title, escaped so it prints as written. */
export function escapeInline(text: string): string {
  return text.replace(/\s+/g, " ").trim().replace(/([\\`*_{}[\]<>#|!])/g, "\\$1");
}

function escapeUrl(url: string): string {
  return url.replace(/[()\s]/g, (c) => encodeURIComponent(c));
}

/**
 * Splits the template body around its story sections: what comes before the first
 * "## ✍ Story N headline", the first story's lines (the pattern every story copies),
 * and what comes after the last one.
 */
function splitStories(body: string): { before: string[]; story: string[]; after: string[] } | null {
  const lines = body.split("\n");
  const first = lines.findIndex((l) => STORY_HEADING.test(l));
  if (first < 0) return null;
  let end = first + 1;
  // The stories end at the first H2 that isn't a story heading.
  while (end < lines.length && !(lines[end].startsWith("## ") && !STORY_HEADING.test(lines[end]))) end++;
  const storyLines = lines.slice(first, end);
  const second = storyLines.findIndex((l, i) => i > 0 && STORY_HEADING.test(l));
  return {
    before: lines.slice(0, first),
    story: second > 0 ? storyLines.slice(0, second) : storyLines,
    after: lines.slice(end),
  };
}

export function buildDraft(templateText: string, opts: { date: string; items: DraftItem[]; digest?: string }): string {
  const { meta, body } = parsePostFile(templateText);
  meta.date = opts.date;
  meta.updated = "";
  meta.draft = true;
  meta.sources = opts.items.map<PostSource>((item) => ({ name: item.source, title: item.title, url: item.url }));
  meta.radarDigest = opts.digest ?? "";

  if (!opts.items.length) return serializePostFile(meta, body);

  const parts = splitStories(body);
  if (!parts) return serializePostFile(meta, body);

  const pattern = parts.story.slice(1); // the story's lines under its heading
  const stories = opts.items.flatMap((item) => [
    `## ${PROMPT_MARK} ${escapeInline(item.title)}`,
    "",
    `**Source:** [${escapeInline(item.source)}](${escapeUrl(item.url)})`,
    ...pattern,
  ]);
  const text = [...parts.before, ...stories, ...parts.after].join("\n").replace(/\n{3,}/g, "\n\n");
  return serializePostFile(meta, text);
}

/** A blank draft from the template, for "New post" in the admin. */
export function buildBlankDraft(templateText: string, date: string): string {
  return buildDraft(templateText, { date, items: [] });
}
