import type { RepoStore } from "@/lib/repo-store";
import type { Source } from "./config";
import type { RawItem } from "./feeds";
import { canonicalUrl } from "./pipeline";

/**
 * Saved copies of the feeds, so the weekly radar sees the whole week even from feeds
 * that only hold a day or two of items (AlphaSignal keeps its latest 50, about two
 * days; Small Business Trends keeps 10, about half a day). `npm run radar:snapshot`
 * saves every enabled feed's current items, run twice a day by a launchd job on the
 * Mac; `npm run radar:collect` merges what was saved with what the feeds show live,
 * then saves again. No Claude and no network beyond the feeds themselves.
 *
 * Items older than the lookback window plus two days are pruned on every save, so the
 * file only ever holds about a week and a half. Ranking and cutting happen later, in
 * the normal run: a story from a snapshot is ranked like any other, and the ones that
 * don't make the cut are dropped there.
 */

export const SNAPSHOT_PATH = "radar/snapshots/feeds.json";
/** Days kept beyond the lookback window, for slack around the Monday run. */
export const KEEP_EXTRA_DAYS = 2;
/** A ceiling per feed, in case a feed floods; newest kept. */
export const MAX_SAVED_PER_FEED = 1500;

export type Snapshot = {
  updatedAt: string | null;
  /** Keyed by the feed's url, so renaming a source in sources.yaml keeps its history. */
  feeds: Record<string, { name: string; items: RawItem[] }>;
};

export function emptySnapshot(): Snapshot {
  return { updatedAt: null, feeds: {} };
}

/** Lenient: a missing or damaged file is an empty snapshot, never an error. */
export function parseSnapshot(text: string | null | undefined): Snapshot {
  if (!text) return emptySnapshot();
  try {
    const data = JSON.parse(text) as Partial<Snapshot>;
    if (!data || typeof data.feeds !== "object" || data.feeds === null) return emptySnapshot();
    return { updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : null, feeds: data.feeds as Snapshot["feeds"] };
  } catch {
    return emptySnapshot();
  }
}

function key(item: RawItem): string {
  return canonicalUrl(item.link);
}

/**
 * A feed's live items plus the saved ones the feed no longer shows. The live copy of an
 * item wins (it has the latest text and Hacker News points). Returns how many came only
 * from the snapshot.
 */
export function withSaved(live: RawItem[], saved: RawItem[]): { items: RawItem[]; fromSnapshot: number } {
  const seen = new Set(live.map(key));
  const extra = saved.filter((s) => !seen.has(key(s)));
  return { items: [...live, ...extra], fromSnapshot: extra.length };
}

/**
 * The snapshot with each fetched feed's items merged in, pruned to the window. A feed
 * that failed this time contributes nothing and keeps what was saved before.
 */
export function mergeSnapshot(snapshot: Snapshot, fetched: { source: Source; items: RawItem[] }[], now: Date, lookbackDays: number): { snapshot: Snapshot; added: number } {
  const cutoff = now.getTime() - (lookbackDays + KEEP_EXTRA_DAYS) * 86_400_000;
  const feeds: Snapshot["feeds"] = {};
  const fetchedUrls = new Set(fetched.map((f) => f.source.url));

  for (const { source, items } of fetched) {
    feeds[source.url] = { name: source.name, items: withSaved(items, snapshot.feeds[source.url]?.items ?? []).items };
  }
  for (const [url, feed] of Object.entries(snapshot.feeds)) if (!fetchedUrls.has(url)) feeds[url] = feed;

  for (const [url, feed] of Object.entries(feeds)) {
    const unique = new Map<string, RawItem>();
    for (const item of feed.items) {
      const t = item.publishedAt ? Date.parse(item.publishedAt) : NaN;
      if (!Number.isFinite(t) || t < cutoff || unique.has(key(item))) continue;
      unique.set(key(item), item);
    }
    const kept = [...unique.values()].sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "")).slice(0, MAX_SAVED_PER_FEED);
    if (kept.length) feeds[url] = { name: feed.name, items: kept };
    else delete feeds[url];
  }
  // New = kept now and not saved before (old items a feed still lists don't count).
  let added = 0;
  for (const [url, feed] of Object.entries(feeds)) {
    const before = new Set((snapshot.feeds[url]?.items ?? []).map(key));
    added += feed.items.filter((i) => !before.has(key(i))).length;
  }
  return { snapshot: { updatedAt: now.toISOString(), feeds }, added };
}

export async function readSnapshot(store: RepoStore): Promise<Snapshot> {
  return parseSnapshot((await store.read(SNAPSHOT_PATH))?.content);
}

export async function writeSnapshot(store: RepoStore, snapshot: Snapshot): Promise<void> {
  await store.save([{ path: SNAPSHOT_PATH, content: `${JSON.stringify(snapshot)}\n` }]);
}

/** Items in the snapshot, all feeds, for the summary line. */
export function snapshotSize(snapshot: Snapshot): number {
  return Object.values(snapshot.feeds).reduce((n, f) => n + f.items.length, 0);
}
