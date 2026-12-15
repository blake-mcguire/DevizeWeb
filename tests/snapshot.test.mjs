/**
 * Saved feed snapshots: feeds that hold only a day or two (AlphaSignal, Small Business
 * Trends) are saved twice a day, and the weekly collect reads the whole week from the
 * saved copies plus the live feed. No network: fake fetches and a temp folder.
 */
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { LocalStore } from "../src/lib/repo-store.ts";
import { collectRadar, takeSnapshot } from "../src/lib/radar/run.ts";
import { SNAPSHOT_PATH, emptySnapshot, mergeSnapshot, parseSnapshot, withSaved } from "../src/lib/radar/snapshot.ts";

const src = (name, url) => ({ name, url, type: "roundup", weight: 2, enabled: true, lane: "frontier", topicsOnly: false });
const item = (slug, day, extra = {}) => ({ title: `Story ${slug}`, link: `https://x.test/${slug}?utm_source=rss`, publishedAt: `2026-12-${String(day).padStart(2, "0")}T12:00:00.000Z`, excerpt: `About ${slug}.`, ...extra });
const NOW = new Date("2026-12-14T13:00:00Z");

test("merge: new items added, the live copy wins, old and undated items pruned, failed feeds keep theirs", () => {
  const a = src("AlphaSignal", "https://alpha.test/feed.xml");
  const b = src("Small Business Trends", "https://sbt.test/feed");
  let { snapshot, added } = mergeSnapshot(emptySnapshot(), [{ source: a, items: [item("one", 9, { points: 120 }), item("two", 8)] }], NOW, 7);
  assert.equal(added, 2);

  ({ snapshot, added } = mergeSnapshot(
    snapshot,
    [
      // "one" again, with fresher data and a different tracking tag: same story, live copy kept.
      { source: a, items: [item("one", 9, { points: 480, link: "https://x.test/one?utm_medium=feed" }), item("three", 13), item("ancient", 1), { ...item("undated", 13), publishedAt: null }] },
      { source: b, items: [] }, // failed this time
    ],
    NOW,
    7
  ));
  assert.equal(added, 1, "only three counts: ancient and undated are pruned, one was saved before");
  const saved = snapshot.feeds[a.url].items;
  assert.deepEqual(saved.map((i) => i.title), ["Story three", "Story one", "Story two"], "newest first; ancient (Dec 1) and undated pruned");
  assert.equal(saved.find((i) => i.title === "Story one").points, 480);
  assert.equal(snapshot.feeds[b.url], undefined, "a feed with nothing saved has no entry");
  assert.equal(snapshot.updatedAt, NOW.toISOString());

  const later = mergeSnapshot(snapshot, [{ source: b, items: [] }], new Date("2026-12-30T00:00:00Z"), 7).snapshot;
  assert.equal(later.feeds[a.url], undefined, "a feed not fetched keeps its items until they age out");
});

test("withSaved: only what the feed no longer shows is added", () => {
  const live = [item("new", 14)];
  const saved = [item("new", 14, { excerpt: "older copy" }), item("gone", 10)];
  const { items, fromSnapshot } = withSaved(live, saved);
  assert.deepEqual(items.map((i) => i.title), ["Story new", "Story gone"]);
  assert.equal(items[0].excerpt, "About new.");
  assert.equal(fromSnapshot, 1);
  assert.deepEqual(parseSnapshot("{not json"), emptySnapshot());
  assert.deepEqual(parseSnapshot(null), emptySnapshot());
});

function radarFolder(feedUrl) {
  const root = mkdtempSync(path.join(os.tmpdir(), "radar-snap-"));
  mkdirSync(path.join(root, "radar"));
  writeFileSync(path.join(root, "radar/sources.yaml"), `sources:\n  - { name: Short Feed, url: ${feedUrl}, type: news, weight: 2 }\n`);
  writeFileSync(path.join(root, "radar/mission.yaml"), "mission: Help SMBs.\nbusiness_functions: [sales]\ntools_smbs_use: [ChatGPT]\nmax_items: 5\nlookback_days: 7\n");
  return root;
}
const rss = (items) =>
  `<rss version="2.0"><channel>${items
    .map((i) => `<item><title>${i.title}</title><link>${i.link}</link><pubDate>${new Date(i.publishedAt).toUTCString()}</pubDate><description>${i.excerpt}</description></item>`)
    .join("")}</channel></rss>`;

test("a snapshot taken midweek fills in the stories a short feed has dropped by Monday", async () => {
  const url = "https://short.test/feed";
  const root = radarFolder(url);
  const store = new LocalStore(root);
  let showing = [item("wed", 9), item("tue", 8)];
  const fetchImpl = async () => new Response(rss(showing), { status: 200 });

  const snap = await takeSnapshot({ now: new Date("2026-12-09T13:00:00Z"), store, fetchImpl });
  assert.deepEqual(snap, { feeds: 1, failed: [], added: 2, saved: 2 });

  // By Monday the feed shows only today's story.
  showing = [item("mon", 14)];
  const collected = await collectRadar({ now: NOW, store, fetchImpl });
  assert.equal(collected.candidates, 3);
  const state = JSON.parse(readFileSync(path.join(root, `radar/work/${collected.date}.state.json`), "utf8"));
  assert.deepEqual(state.windowed.map((c) => c.title).sort(), ["Story mon", "Story tue", "Story wed"]);
  assert.equal(state.feeds[0].fromSnapshot, 2);
  assert.ok(!collected.warnings.some((w) => /reached back part of the week/.test(w)));
  const saved = JSON.parse(readFileSync(path.join(root, SNAPSHOT_PATH), "utf8"));
  assert.equal(saved.feeds[url].items.length, 3, "collect saves today's items too");
});

test("a feed that is cut short with no snapshot behind it is flagged", async () => {
  const root = radarFolder("https://short.test/feed");
  const today = Array.from({ length: 10 }, (_, i) => item(`today-${i}`, 14));
  const collected = await collectRadar({ now: NOW, store: new LocalStore(root), fetchImpl: async () => new Response(rss(today), { status: 200 }) });
  assert.ok(collected.warnings.some((w) => /only reached back part of the week[^.]*Short Feed \(0\.\d days\)/.test(w)));
});
