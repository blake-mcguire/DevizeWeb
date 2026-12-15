import { createHash } from "node:crypto";
import type { Lane, Mission, Source, SourceType } from "./config";
import type { RawItem } from "./feeds";

/**
 * The radar's deterministic steps, in the order a run takes them: normalise, keep
 * the lookback window, drop duplicates, drop what an earlier digest already had,
 * pick the stories Claude scores (two pools: ready-to-use and frontier), then (after
 * Claude scores them) rank each section.
 * No network and no clock of their own, so the tests can run every step.
 */

export type Status =
  | "included"
  | "below-threshold"
  | "over-limit"
  | "same-story"
  | "duplicate"
  | "seen-before"
  | "excluded"
  | "not-scored"
  | "out-of-window";

/** An industry angle: one specific automation, for one kind of business, that a story makes possible. */
export type Angle = { industry: string; idea: string };

export type Matches = { tools: string[]; functions: string[]; include: string[]; exclude: string[]; topics: string[]; signals: string[] };

export type Candidate = {
  id: string;
  title: string;
  link: string;
  source: string;
  sourceType: SourceType;
  weight: number;
  /** The section the story is in: its source's lane until Claude says otherwise. */
  lane: Lane;
  sourceLane: Lane;
  topicsOnly: boolean;
  /** Hacker News points, if it came from Hacker News. */
  points: number | null;
  /** Claude's industry angles (stories that make the digest). Missing in older digests. */
  angles: Angle[];
  publishedAt: string | null;
  excerpt: string;
  matches: Matches;
  prefilterScore: number;
  actionable: number | null;
  summary: string;
  story: string;
  scoredBy: "claude" | "fallback" | null;
  rankScore: number;
  status: Status;
  note: string;
  alsoCoveredBy: string[];
};

/** The lowest Claude score (0-10 "actionable") a story needs to make the digest. */
export const MIN_ACTIONABLE = 6;
/** How many ready-to-use stories go to Claude for scoring. */
export const LLM_CANDIDATES = 40;
/**
 * So one prolific product source can't fill the 40 (Zapier's weekly listicles name so
 * many tools that they outrank real launches in the prefilter): at most this many from
 * each. Seats left over in a quiet week go to the best stories that hit the limit.
 */
export const READY_PER_SOURCE = 8;
/** How many frontier stories go to Claude for scoring. */
export const FRONTIER_CANDIDATES = 30;
/**
 * So no one source fills the frontier pool (Hacker News's 1,000-point threads would
 * otherwise crowd out the research blogs): each frontier source's best story gets a seat
 * first, then the rest go by score, at most this many from each source (more from a
 * topics_only source, which links out to the whole web). Seats left over in a quiet
 * week go to the best stories that hit a limit.
 */
export const FRONTIER_PER_SOURCE = 5;
export const FRONTIER_PER_AGGREGATOR = 10;

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…", mdash: "—", ndash: "–", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“" };

export function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, code: string) => {
    if (code[0] === "#") {
      const n = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) && n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m;
    }
    return ENTITIES[code.toLowerCase()] ?? m;
  });
}

export function stripHtml(html: string, max = 600): string {
  const text = decodeEntities(
    html
      .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]*>/g, " ")
  )
    .replace(/<[^>]*>/g, " ") // tags that were themselves entity-encoded
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max - 1).replace(/\s+\S*$/, "")}…` : text;
}

/** Drops utm_* tracking, the #fragment and any trailing slash, and lowercases the host. */
export function canonicalUrl(url: string): string {
  try {
    const u = new URL(url.trim());
    u.hash = "";
    u.hostname = u.hostname.toLowerCase();
    for (const key of [...u.searchParams.keys()]) if (/^utm_/i.test(key)) u.searchParams.delete(key);
    let out = u.toString();
    const q = out.indexOf("?");
    const base = q < 0 ? out : out.slice(0, q);
    const query = q < 0 ? "" : out.slice(q);
    out = base.replace(/\/+$/, "") + (query === "?" ? "" : query);
    return out;
  } catch {
    return url.trim().replace(/\/+$/, "");
  }
}

const STOPWORDS = new Set(
  "a an and are as at be by for from has have how in into is it its new now of on or our the their this to was we what when why will with you your".split(" ")
);

export function titleTokens(title: string): string[] {
  return decodeEntities(title)
    .toLowerCase()
    .replace(/[’']/g, "")
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));
}

/** Share of the shorter title's words that the other title also has. */
export function titleOverlap(a: string, b: string): number {
  const A = new Set(titleTokens(a));
  const B = new Set(titleTokens(b));
  // Short titles ("Gemini update") are too generic to merge on partial overlap: only an exact word match counts.
  if (A.size < 4 || B.size < 4) return A.size > 0 && [...A].sort().join(" ") === [...B].sort().join(" ") ? 1 : 0;
  let common = 0;
  for (const t of A) if (B.has(t)) common++;
  return common / Math.min(A.size, B.size);
}

export function titleHash(title: string): string {
  const key = [...new Set(titleTokens(title))].sort().join(" ");
  return createHash("sha1").update(key).digest("hex").slice(0, 16);
}

export function normalize(raw: RawItem, source: Source): Candidate {
  const link = canonicalUrl(raw.link);
  return {
    id: createHash("sha1").update(link).digest("hex").slice(0, 10),
    title: stripHtml(raw.title, 300),
    link,
    source: source.name,
    sourceType: source.type,
    weight: source.weight,
    lane: source.lane ?? "ready",
    sourceLane: source.lane ?? "ready",
    topicsOnly: source.topicsOnly ?? false,
    points: typeof raw.points === "number" ? raw.points : null,
    angles: [],
    publishedAt: raw.publishedAt,
    excerpt: stripHtml(raw.excerpt),
    matches: { tools: [], functions: [], include: [], exclude: [], topics: [], signals: [] },
    prefilterScore: 0,
    actionable: null,
    summary: "",
    story: "",
    scoredBy: null,
    rankScore: 0,
    status: "not-scored",
    note: "",
    alsoCoveredBy: [],
  };
}

export function inWindow(c: Candidate, now: Date, days: number): boolean {
  if (!c.publishedAt) return false;
  const t = Date.parse(c.publishedAt);
  // A little slack into the future: some feeds stamp items with tomorrow's date.
  return t >= now.getTime() - days * 86_400_000 && t <= now.getTime() + 86_400_000;
}

const TYPE_RANK: Record<SourceType, number> = { primary: 0, news: 1, roundup: 2 };

/** Which of two reports of the same story to keep: primary over news over roundup, then weight, then the earlier one. */
export function preferred(a: Candidate, b: Candidate): Candidate {
  if (TYPE_RANK[a.sourceType] !== TYPE_RANK[b.sourceType]) return TYPE_RANK[a.sourceType] < TYPE_RANK[b.sourceType] ? a : b;
  if (a.weight !== b.weight) return a.weight > b.weight ? a : b;
  if ((a.actionable ?? -1) !== (b.actionable ?? -1)) return (a.actionable ?? -1) > (b.actionable ?? -1) ? a : b;
  if (a.publishedAt && b.publishedAt && a.publishedAt !== b.publishedAt) return a.publishedAt < b.publishedAt ? a : b;
  return a;
}

/**
 * Same canonical URL, or titles sharing at least `threshold` of their words, count as
 * one story. The kept item lists the other publishers in alsoCoveredBy; the dropped
 * ones are marked "duplicate" (or `status`) with a note naming the kept one.
 */
export function dedupe(items: Candidate[], threshold = 0.8, status: Status = "duplicate", sameStory?: (a: Candidate, b: Candidate) => boolean): Candidate[] {
  const kept: Candidate[] = [];
  const matches = (a: Candidate, b: Candidate) => a.link === b.link || titleOverlap(a.title, b.title) >= threshold || Boolean(sameStory?.(a, b));
  for (const item of items) {
    const hits = kept.flatMap((k, i) => (matches(k, item) ? [i] : []));
    if (!hits.length) {
      kept.push(item);
      continue;
    }
    // The new item can join two groups that didn't match each other (one by URL, one by
    // title); they become one story.
    const group = [item, ...hits.map((i) => kept[i])];
    const winner = group.reduce((a, b) => preferred(a, b));
    for (const loser of group) {
      if (loser === winner) continue;
      loser.status = status;
      loser.note = `Same story as "${winner.title}" (${winner.source}).`;
      for (const s of [loser.source, ...loser.alsoCoveredBy]) if (s !== winner.source && !winner.alsoCoveredBy.includes(s)) winner.alsoCoveredBy.push(s);
      loser.alsoCoveredBy = [];
    }
    for (const i of [...hits].reverse()) kept.splice(i, 1);
    kept.splice(hits[0], 0, winner);
  }
  return kept;
}

export type History = { digests: Record<string, { urls: string[]; titles: string[] }> };

/** True when an earlier digest (not the one being rewritten today) already carried this story. */
export function seenBefore(c: Candidate, history: History, today: string): boolean {
  for (const [date, d] of Object.entries(history.digests ?? {})) {
    if (date === today) continue;
    if (d.urls?.includes(c.link) || d.titles?.includes(titleHash(c.title))) return true;
  }
  return false;
}

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Whole-word, case-insensitive matches of each phrase. */
export function matchTerms(text: string, terms: string[]): string[] {
  return terms.filter((term) => new RegExp(`(?<![a-z0-9])${escapeRe(term.trim())}(?![a-z0-9])`, "i").test(text));
}

/** "bookkeeping and finance" counts as two terms; the label stays the line Blake wrote. */
export function matchFunctions(text: string, functions: string[]): string[] {
  return functions.filter((line) => matchTerms(text, line.split(/\s+and\s+|,|\//i).map((p) => p.trim()).filter(Boolean)).length > 0);
}

/**
 * mission.yaml as a filter. A story that hits an exclude signal is dropped unless it
 * also names a tool or a business function (then it is only demoted). Tools, functions
 * and include signals boost it. The score only picks which stories Claude sees.
 */
export function prefilter(items: Candidate[], mission: Mission): Candidate[] {
  const survivors: Candidate[] = [];
  for (const c of items) {
    const text = `${c.title}. ${c.excerpt}`;
    c.matches = {
      tools: matchTerms(text, mission.tools),
      functions: matchFunctions(text, mission.businessFunctions),
      include: matchTerms(text, mission.includeSignals),
      exclude: matchTerms(text, mission.excludeSignals),
      topics: matchTerms(text, mission.frontier.topics),
      signals: matchTerms(text, mission.frontier.signals),
    };
    const relevant = c.matches.tools.length + c.matches.functions.length > 0;
    if (c.matches.exclude.length && !relevant) {
      c.status = "excluded";
      c.note = `Exclude signal: ${c.matches.exclude.join(", ")}.`;
      continue;
    }
    c.prefilterScore =
      3 * c.matches.tools.length + 2 * c.matches.functions.length + c.matches.include.length - 3 * c.matches.exclude.length + c.weight;
    survivors.push(c);
  }
  return survivors.sort((a, b) => b.prefilterScore - a.prefilterScore || (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}

/** Up to 4 extra points for a story Hacker News readers voted up (150 points each). */
function pointsBonus(c: Candidate): number {
  return c.points ? Math.min(4, Math.floor(c.points / 150)) : 0;
}

/**
 * Which stories Claude scores, in two pools.
 *
 * Ready to use: stories from ready-lane sources, through the mission.yaml prefilter
 * (tools, business functions, include and exclude signals); the top 40.
 *
 * Frontier: stories from frontier-lane sources, plus ready-lane stories the first pool
 * left out that carry a frontier signal (a research post on a product blog, say). They
 * rank by frontier topics and signals, source weight and Hacker News points; the top
 * 30. Frontier exclude signals drop a story. A source marked topics_only (Hacker News)
 * keeps only stories that match a frontier topic.
 */
export function selectForScoring(items: Candidate[], mission: Mission): Candidate[] {
  const ready = prefilter(
    items.filter((c) => c.sourceLane === "ready"),
    mission
  );
  const readyPool: Candidate[] = [];
  const readyCount = new Map<string, number>();
  const capped = new Set<Candidate>();
  for (const c of ready) {
    if (readyPool.length >= LLM_CANDIDATES) break;
    const taken = readyCount.get(c.source) ?? 0;
    if (taken >= READY_PER_SOURCE) {
      capped.add(c);
      continue;
    }
    readyPool.push(c);
    readyCount.set(c.source, taken + 1);
  }
  for (const c of ready) {
    if (readyPool.length >= LLM_CANDIDATES) break;
    if (!readyPool.includes(c)) {
      readyPool.push(c);
      capped.delete(c);
    }
  }
  readyPool.sort((a, b) => ready.indexOf(a) - ready.indexOf(b));

  const frontier: Candidate[] = [];
  for (const c of items) {
    if (readyPool.includes(c)) continue;
    const text = `${c.title}. ${c.excerpt}`;
    if (c.sourceLane === "ready") {
      // prefilter() already matched it; only a frontier signal brings it over.
      if (!c.matches.signals.length) continue;
    } else {
      c.matches = {
        tools: [],
        functions: [],
        include: [],
        exclude: [],
        topics: matchTerms(text, mission.frontier.topics),
        signals: matchTerms(text, mission.frontier.signals),
      };
      if (c.topicsOnly && !c.matches.topics.length) {
        c.status = "excluded";
        c.note = "No frontier topic (this source keeps AI stories only).";
        continue;
      }
    }
    const blocked = matchTerms(text, mission.frontier.excludeSignals);
    if (blocked.length) {
      c.status = "excluded";
      c.note = `Frontier exclude signal: ${blocked.join(", ")}.`;
      continue;
    }
    c.status = "not-scored";
    c.note = "";
    c.prefilterScore =
      2 * Math.min(c.matches.topics.length, 4) + 2 * Math.min(c.matches.signals.length, 2) + c.weight + pointsBonus(c) + (c.sourceLane === "frontier" ? 2 : 0);
    frontier.push(c);
  }
  const byScore = (a: Candidate, b: Candidate) => b.prefilterScore - a.prefilterScore || (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");
  frontier.sort(byScore);
  const frontierPool: Candidate[] = [];
  const perSource = new Map<string, number>();
  const take = (c: Candidate) => {
    frontierPool.push(c);
    perSource.set(c.source, (perSource.get(c.source) ?? 0) + 1);
  };
  const open = (c: Candidate) => frontierPool.length < FRONTIER_CANDIDATES && !frontierPool.includes(c);
  for (const c of frontier) if (c.sourceLane === "frontier" && !perSource.has(c.source) && open(c)) take(c);
  for (const c of frontier) if (open(c) && (perSource.get(c.source) ?? 0) < (c.topicsOnly ? FRONTIER_PER_AGGREGATOR : FRONTIER_PER_SOURCE)) take(c);
  for (const c of frontier) if (open(c)) take(c);
  frontierPool.sort(byScore);

  for (const c of [...ready.filter((r) => !readyPool.includes(r)), ...frontier]) {
    if (frontierPool.includes(c)) continue;
    c.status = "not-scored";
    c.note = frontier.includes(c)
      ? `Outside the top ${FRONTIER_CANDIDATES} frontier stories.`
      : capped.has(c)
        ? `Over the limit of ${READY_PER_SOURCE} stories from ${c.source} among the ${LLM_CANDIDATES} scored.`
        : `Outside the top ${LLM_CANDIDATES} of the prefilter.`;
  }
  for (const c of frontierPool) c.lane = "frontier";
  return [...readyPool, ...frontierPool];
}

/** When Claude can't be reached: a rough score from the prefilter, so a digest still goes out. */
export function fallbackActionable(c: Candidate): number {
  const m = c.matches;
  if (c.lane === "frontier") return Math.max(0, Math.min(7, 2 + Math.min(m.topics.length, 3) + Math.min(m.signals.length, 2) + pointsBonus(c)));
  return Math.max(0, Math.min(8, 3 + 2 * m.tools.length + m.functions.length + m.include.length - 3 * m.exclude.length));
}

/** Story keys from Claude ("openai-chatgpt-pulse"), compared loosely. */
export function storyKey(story: string): string {
  return story.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/**
 * Final ranking: actionable × source weight. Only stories with an actionable score of
 * MIN_ACTIONABLE or more are kept, at most `maxItems` of them.
 */
export function rank(scored: Candidate[], maxItems: number): Candidate[] {
  const unique = dedupe(scored, 0.8, "same-story", (a, b) => Boolean(a.story) && storyKey(a.story) === storyKey(b.story));
  for (const c of unique) c.rankScore = (c.actionable ?? 0) * c.weight;
  const eligible = unique.filter((c) => {
    if ((c.actionable ?? 0) >= MIN_ACTIONABLE) return true;
    c.status = "below-threshold";
    c.note = `Scored ${c.actionable ?? 0}/10, under ${MIN_ACTIONABLE}.`;
    return false;
  });
  eligible.sort(
    (a, b) => b.rankScore - a.rankScore || TYPE_RANK[a.sourceType] - TYPE_RANK[b.sourceType] || (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "")
  );
  eligible.forEach((c, i) => {
    c.status = i < maxItems ? "included" : "over-limit";
    if (i >= maxItems) c.note = `Ranked ${i + 1}; the digest keeps ${maxItems}.`;
  });
  return eligible.slice(0, maxItems);
}

/**
 * Both sections: the same story once across them (by Claude's story key or title),
 * then each ranked on its own with its own limit.
 */
export function rankLanes(scored: Candidate[], mission: Mission): { ready: Candidate[]; frontier: Candidate[] } {
  const unique = dedupe(scored, 0.8, "same-story", (a, b) => Boolean(a.story) && storyKey(a.story) === storyKey(b.story));
  return {
    ready: rank(unique.filter((c) => c.lane !== "frontier"), mission.maxItems),
    frontier: rank(unique.filter((c) => c.lane === "frontier"), mission.frontier.maxItems),
  };
}
