import type { FeedHealth } from "./feeds";
import type { Candidate } from "./pipeline";

/**
 * The digest files. radar/digests/YYYY-MM-DD.md is the short list in the exact
 * four-field format; YYYY-MM-DD.json beside it holds every story the run looked at,
 * with its scores and why it was or wasn't kept, plus each feed's health.
 */

export const TZ = "America/Chicago";

export type DigestJson = {
  date: string;
  window: { from: string; to: string; label: string };
  generatedAt: string;
  trigger: "scheduled" | "manual";
  model: string;
  scoringError: string | null;
  configProblems: string[];
  counts: Record<string, number>;
  feeds: FeedHealth[];
  /** The "Ready to use" section. */
  items: Candidate[];
  /** The "On the frontier" section (missing in digests from before it existed). */
  frontier?: Candidate[];
  candidates: Candidate[];
};

/** YYYY-MM-DD for a moment, in Central time. */
export function centralDay(d: Date): string {
  return d.toLocaleDateString("en-CA", { timeZone: TZ });
}

function short(day: string, withYear: boolean): string {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    ...(withYear ? { year: "numeric" } : {}),
    timeZone: "UTC",
  });
}

/** "Dec 7 to Dec 14, 2026" (or "Dec 28, 2026 to Jan 4, 2027" across a new year). */
export function windowLabel(from: string, to: string): string {
  const sameYear = from.slice(0, 4) === to.slice(0, 4);
  return `${short(from, !sameYear)} to ${short(to, true)}`;
}

/** "Dec 14, 2026", for the email subject. */
export function dayLabel(day: string): string {
  return short(day, true);
}

export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

function oneLine(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function storyLines(items: Candidate[]): string[] {
  if (!items.length) return ["_Nothing scored 6 or higher this week._", ""];
  return items.flatMap((item) => [
    `### ${oneLine(item.title)}`,
    `- **Summary:** ${oneLine(item.summary || item.excerpt)}`,
    `- **Source:** ${oneLine(item.source)}`,
    `- **Link:** ${item.link}`,
    "",
  ]);
}

/**
 * The digest: two sections, each story in the brief's four-field format. "Ready to use"
 * is what a business can switch on now; "On the frontier" is research and the cutting
 * edge, for Blake to translate into business insight.
 */
/** Claude's industry angles for the digest's stories: ideas for posts and prospect material. */
function angleLines(items: Candidate[]): string[] {
  const withAngles = items.filter((c) => c.angles?.length);
  if (!withAngles.length) return [];
  return [
    "## Industry angles",
    "",
    "_Claude's ideas for specific automations, by kind of business. Research notes: they never go into a post._",
    "",
    ...withAngles.flatMap((c) => [`### ${oneLine(c.title)}`, ...c.angles.map((a) => `- **${oneLine(a.industry)}:** ${oneLine(a.idea)}`), ""]),
  ];
}

export function digestMarkdown(label: string, ready: Candidate[], frontier: Candidate[] = []): string {
  return [
    `# AI Radar: ${label}`,
    "",
    "## Ready to use",
    "",
    ...storyLines(ready),
    "## On the frontier",
    "",
    ...storyLines(frontier),
    ...angleLines([...ready, ...frontier]),
  ].join("\n");
}
