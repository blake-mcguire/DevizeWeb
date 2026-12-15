import "server-only";

import { LocalStore, type RepoStore } from "@/lib/repo-store";
import { parseMission, parseSources, type Mission } from "./config";
import { addDays, centralDay, digestMarkdown, windowLabel, type DigestJson } from "./digest";
import { enrichExcerpts } from "./article";
import { fetchFeed, type FeedHealth } from "./feeds";
import { dedupe, inWindow, normalize, rankLanes, seenBefore, selectForScoring, titleHash, type Candidate, type History } from "./pipeline";
import { applyScores, scoringRequest } from "./score";
import { mergeSnapshot, readSnapshot, snapshotSize, withSaved, writeSnapshot } from "./snapshot";

/**
 * One radar run (brief section 3.2), in two halves with Claude in between. The weekly
 * task in the Claude app runs all three steps; see scripts/radar.mjs.
 *
 *   npm run radar:collect   steps 1 to 6: feeds, window, duplicates, earlier digests,
 *                           then two pools for Claude (the top 40 ready-to-use stories
 *                           and the top 30 frontier stories, see selectForScoring), with
 *                           thin stories filled in from their articles. Writes them to
 *                           radar/work/<date>.to-score.json.
 *   (Claude)                reads that file, writes radar/work/<date>.scores.json.
 *   npm run radar:finish    steps 8 and 9: applies the scores, ranks, and writes the
 *                           digest (.md and .json) and the history.
 *
 * Everything stays on Blake's Mac: radar/digests, radar/history.json and radar/work are
 * in .gitignore. A feed that fails is logged and skipped; a missing or broken scores
 * file falls back to the feed text. Only missing config files stop a run.
 */

export const RADAR_DIR = "radar";
export const DIGEST_DIR = `${RADAR_DIR}/digests`;
export const WORK_DIR = `${RADAR_DIR}/work`;

export type Trigger = "scheduled" | "manual";

type WorkState = {
  date: string;
  generatedAt: string;
  trigger: Trigger;
  mission: Mission;
  configProblems: string[];
  warnings: string[];
  feeds: FeedHealth[];
  /** Every story inside the window, with its status so far. */
  windowed: Candidate[];
  /** Indexes into windowed of the stories sent to Claude. */
  toScore: number[];
};

export type CollectResult = {
  date: string;
  toScore: number;
  candidates: number;
  feedsOk: number;
  feedsFailed: string[];
  /** Repository paths. */
  toScoreFile: string;
  scoresFile: string;
  warnings: string[];
};

export type FinishResult = {
  date: string;
  label: string;
  items: number;
  frontier: number;
  candidates: number;
  digestFile: string;
  markdown: string;
  warnings: string[];
};

const STATUS_ORDER: Candidate["status"][] = [
  "included",
  "over-limit",
  "below-threshold",
  "same-story",
  "not-scored",
  "excluded",
  "seen-before",
  "duplicate",
  "out-of-window",
];

const statePath = (date: string) => `${WORK_DIR}/${date}.state.json`;
const toScorePath = (date: string) => `${WORK_DIR}/${date}.to-score.json`;
const scoresPath = (date: string) => `${WORK_DIR}/${date}.scores.json`;

async function readHistory(store: RepoStore, warnings: string[]): Promise<History> {
  const file = await store.read(`${RADAR_DIR}/history.json`);
  if (!file) return { digests: {} };
  try {
    const parsed = JSON.parse(file.content) as History;
    return parsed && typeof parsed.digests === "object" ? parsed : { digests: {} };
  } catch {
    warnings.push("radar/history.json could not be read, so this run could not skip stories from earlier digests.");
    return { digests: {} };
  }
}

/**
 * `npm run radar:snapshot`: save every enabled feed's current items (see snapshot.ts).
 * Run twice a day by a launchd job, so feeds that hold only a day or two are covered
 * for the whole week. Never throws for a failed feed; it just keeps what was saved.
 */
export async function takeSnapshot(
  opts: { now?: Date; store?: RepoStore; fetchImpl?: typeof fetch } = {}
): Promise<{ feeds: number; failed: string[]; added: number; saved: number }> {
  const now = opts.now ?? new Date();
  const store = opts.store ?? new LocalStore();
  const [sourcesFile, missionFile] = await Promise.all([store.read(`${RADAR_DIR}/sources.yaml`), store.read(`${RADAR_DIR}/mission.yaml`)]);
  if (!sourcesFile || !missionFile) throw new Error("radar/sources.yaml or radar/mission.yaml is missing.");
  const enabled = parseSources(sourcesFile.content).sources.filter((s) => s.enabled);
  const mission = parseMission(missionFile.content);
  const since = new Date(now.getTime() - (mission.lookbackDays + 1) * 86_400_000);
  const fetched = await Promise.all(enabled.map((s) => fetchFeed(s, opts.fetchImpl, { since })));
  const { snapshot, added } = mergeSnapshot(
    await readSnapshot(store),
    fetched.map((f, i) => ({ source: enabled[i], items: f.items })),
    now,
    mission.lookbackDays
  );
  await writeSnapshot(store, snapshot);
  return { feeds: enabled.length, failed: fetched.filter((f) => !f.health.ok).map((f) => f.health.name), added, saved: snapshotSize(snapshot) };
}

export async function collectRadar(
  opts: { trigger?: Trigger; now?: Date; store?: RepoStore; fetchImpl?: typeof fetch } = {}
): Promise<CollectResult> {
  const now = opts.now ?? new Date();
  const store = opts.store ?? new LocalStore();
  const date = centralDay(now);
  const warnings: string[] = [];

  // 1. Config, from the files as they are now.
  const [sourcesFile, missionFile] = await Promise.all([store.read(`${RADAR_DIR}/sources.yaml`), store.read(`${RADAR_DIR}/mission.yaml`)]);
  if (!sourcesFile || !missionFile) throw new Error("radar/sources.yaml or radar/mission.yaml is missing.");
  const { sources, problems } = parseSources(sourcesFile.content);
  const mission = parseMission(missionFile.content);
  warnings.push(...problems.map((p) => `sources.yaml: ${p}`));
  const history = await readHistory(store, warnings);

  // 2. Fetch every enabled feed at once (10 seconds each), and normalise.
  const enabled = sources.filter((s) => s.enabled);
  const since = new Date(now.getTime() - (mission.lookbackDays + 1) * 86_400_000);
  const fetched = await Promise.all(enabled.map((s) => fetchFeed(s, opts.fetchImpl, { since })));

  // 2b. Saved snapshots (radar/snapshots): items short feeds no longer show. Saved again with today's items.
  const { snapshot } = mergeSnapshot(
    await readSnapshot(store),
    fetched.map((f, i) => ({ source: enabled[i], items: f.items })),
    now,
    mission.lookbackDays
  );
  await writeSnapshot(store, snapshot);

  const windowed: Candidate[] = [];
  const windowStart = now.getTime() - mission.lookbackDays * 86_400_000;
  const shortFeeds: string[] = [];
  fetched.forEach(({ items, health }, i) => {
    const all = withSaved(items, snapshot.feeds[enabled[i].url]?.items ?? []).items;
    all.forEach((raw, n) => {
      const c = normalize(raw, enabled[i]);
      // 3. The lookback window.
      if (inWindow(c, now, mission.lookbackDays)) {
        windowed.push(c);
        health.itemsInWindow++;
        if (n >= items.length) health.fromSnapshot++;
      }
    });
    // A feed that shows 10+ items yet doesn't reach back to the start of the week is cut short.
    const times = all.map((r) => Date.parse(r.publishedAt ?? "")).filter(Number.isFinite);
    if (health.ok && items.length >= 10 && times.length && Math.min(...times) > windowStart + 86_400_000) {
      shortFeeds.push(`${health.name} (${((now.getTime() - Math.min(...times)) / 86_400_000).toFixed(1)} days)`);
    }
  });
  if (shortFeeds.length) {
    warnings.push(
      `Feeds that only reached back part of the week, even with saved snapshots: ${shortFeeds.join(", ")}. The daily snapshot keeps the rest of the week; check that it is running (see radar/WEEKLY-TASK.md).`
    );
  }
  const feeds = fetched.map((f) => f.health);
  const feedsFailed = feeds.filter((f) => !f.ok).map((f) => f.name);
  if (feedsFailed.length) warnings.push(`Feeds that failed this run: ${feedsFailed.join(", ")}. See the feed health table on /admin/radar.`);

  // 4. Duplicates (same URL or near-identical title); the primary source's copy is kept.
  const unique = dedupe(windowed);

  // 5. Stories an earlier digest already carried.
  const fresh = unique.filter((c) => {
    if (!seenBefore(c, history, date)) return true;
    c.status = "seen-before";
    c.note = "In an earlier digest.";
    return false;
  });

  // 6. The two pools for Claude, and the article text for stories that have little.
  const toScore = selectForScoring(fresh, mission);
  await enrichExcerpts(toScore, opts.fetchImpl);

  const state: WorkState = {
    date,
    generatedAt: now.toISOString(),
    trigger: opts.trigger ?? "manual",
    mission,
    configProblems: problems,
    warnings,
    feeds,
    windowed,
    toScore: toScore.map((c) => windowed.indexOf(c)),
  };
  // A rerun the same day starts clean: an old scores file must not be applied to new stories.
  await store.save([
    { path: statePath(date), content: `${JSON.stringify(state, null, 2)}\n` },
    { path: toScorePath(date), content: `${JSON.stringify(scoringRequest(toScore, mission, scoresPath(date)), null, 2)}\n` },
    { path: scoresPath(date), content: null },
  ]);

  return {
    date,
    toScore: toScore.length,
    candidates: windowed.length,
    feedsOk: feeds.length - feedsFailed.length,
    feedsFailed,
    toScoreFile: toScorePath(date),
    scoresFile: scoresPath(date),
    warnings,
  };
}

/** The latest collected run that hasn't been finished, if any. */
async function latestWork(store: RepoStore): Promise<string | null> {
  const dates = (await store.list(WORK_DIR))
    .map((e) => e.name.match(/^(\d{4}-\d{2}-\d{2})\.state\.json$/)?.[1])
    .filter((d): d is string => Boolean(d))
    .sort();
  return dates.at(-1) ?? null;
}

export async function finishRadar(opts: { date?: string; store?: RepoStore } = {}): Promise<FinishResult> {
  const store = opts.store ?? new LocalStore();
  const date = opts.date ?? (await latestWork(store));
  if (!date) throw new Error("Nothing to finish: run `npm run radar:collect` first.");
  const stateFile = await store.read(statePath(date));
  if (!stateFile) throw new Error(`No collected run for ${date}: run \`npm run radar:collect\` first.`);
  const state = JSON.parse(stateFile.content) as WorkState;
  const { windowed, mission } = state;
  const warnings = [...state.warnings];
  const toScore = state.toScore.map((i) => windowed[i]).filter(Boolean);

  // 7. Claude's scores, from the file the weekly task wrote.
  const scores = await store.read(scoresPath(date));
  const scoring = applyScores(toScore, scores?.content ?? null);
  if (scoring.error) warnings.unshift(scoring.error);

  // 8. Rank each section: score × weight, 6 or more, at most max_items (frontier: its own max).
  const { ready: items, frontier } = rankLanes(toScore, mission);

  // 9. The digest files and the history.
  const from = addDays(date, -mission.lookbackDays);
  const label = windowLabel(from, date);
  const markdown = digestMarkdown(label, items, frontier);
  const counts: Record<string, number> = {};
  for (const c of windowed) counts[c.status] = (counts[c.status] ?? 0) + 1;
  const candidates = [...windowed].sort(
    (a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status) || b.rankScore - a.rankScore || b.prefilterScore - a.prefilterScore
  );
  const json: DigestJson = {
    date,
    window: { from, to: date, label },
    generatedAt: state.generatedAt,
    trigger: state.trigger,
    model: scoring.model,
    scoringError: scoring.error,
    configProblems: state.configProblems,
    counts,
    feeds: state.feeds,
    items,
    frontier,
    candidates,
  };
  const history = await readHistory(store, warnings);
  const kept = [...items, ...frontier];
  history.digests = { ...history.digests, [date]: { urls: kept.map((c) => c.link), titles: kept.map((c) => titleHash(c.title)) } };

  await store.save([
    { path: `${DIGEST_DIR}/${date}.md`, content: markdown },
    { path: `${DIGEST_DIR}/${date}.json`, content: `${JSON.stringify(json, null, 2)}\n` },
    { path: `${RADAR_DIR}/history.json`, content: `${JSON.stringify(history, null, 2)}\n` },
    { path: statePath(date), content: null },
    { path: toScorePath(date), content: null },
    { path: scoresPath(date), content: null },
  ]);

  return { date, label, items: items.length, frontier: frontier.length, candidates: windowed.length, digestFile: `${DIGEST_DIR}/${date}.md`, markdown, warnings };
}
