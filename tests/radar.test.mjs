/**
 * The AI News Radar's deterministic steps (src/lib/radar/*): reading feeds (RSS, Atom,
 * broken XML), normalising links, the window, duplicates, history, the mission filter,
 * ranking, the digest's exact format, Claude's scores file, and a whole collect and
 * finish run in a temporary folder. No network, no Claude.
 */
import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { parseMission, parseSources } from "../src/lib/radar/config.ts";
import { digestMarkdown, windowLabel, centralDay, addDays } from "../src/lib/radar/digest.ts";
import { fetchFeed, parseFeed } from "../src/lib/radar/feeds.ts";
import {
  canonicalUrl,
  dedupe,
  inWindow,
  matchFunctions,
  normalize,
  prefilter,
  rank,
  seenBefore,
  stripHtml,
  titleHash,
  titleOverlap,
} from "../src/lib/radar/pipeline.ts";
import { collectRadar, finishRadar } from "../src/lib/radar/run.ts";
import { applyScores, scoringRequest } from "../src/lib/radar/score.ts";
import { LocalStore } from "../src/lib/repo-store.ts";

const NOW = new Date("2026-12-14T12:43:00Z");
const src = (over = {}) => ({ name: "OpenAI News", url: "https://x.test/feed", type: "primary", weight: 3, enabled: true, ...over });

const MISSION = parseMission(`
mission: Help SMBs.
audience: Owners.
business_functions: [sales, bookkeeping and finance, hiring and HR]
tools_smbs_use: [ChatGPT, QuickBooks, Meta, Microsoft 365]
include_signals: [now available, rolling out]
exclude_signals: [raises, funding round, benchmark]
max_items: 2
lookback_days: 7
`);

test("RSS 2.0 with CDATA and HTML excerpts", () => {
  const items = parseFeed(`<?xml version="1.0"?><rss version="2.0"><channel><title>T</title>
    <item><title><![CDATA[ChatGPT can now do X]]></title><link>https://openai.com/index/x/?utm_source=rss</link>
    <pubDate>Fri, 12 Dec 2026 17:00:00 GMT</pubDate><description><![CDATA[<p>Now <b>available</b> to Plus.</p>]]></description></item>
  </channel></rss>`);
  assert.equal(items.length, 1);
  assert.equal(items[0].title, "ChatGPT can now do X");
  assert.equal(items[0].publishedAt, "2026-12-12T17:00:00.000Z");
  assert.equal(stripHtml(items[0].excerpt), "Now available to Plus.");
});

test("Atom with several links picks rel=alternate", () => {
  const items = parseFeed(`<feed xmlns="http://www.w3.org/2005/Atom"><entry><title type="html">Gemini in Gmail</title>
    <link rel="replies" href="https://x.test/comments"/><link rel="alternate" href="https://workspaceupdates.googleblog.com/2026/12/a.html"/>
    <published>2026-12-10T09:00:00-08:00</published><content type="html">&lt;p&gt;Rolling out&lt;/p&gt;</content></entry></feed>`);
  assert.equal(items[0].link, "https://workspaceupdates.googleblog.com/2026/12/a.html");
  assert.equal(items[0].publishedAt, "2026-12-10T17:00:00.000Z");
  assert.equal(stripHtml(items[0].excerpt), "Rolling out");
});

test("a feed with bare & (like PYMNTS) still parses", () => {
  const items = parseFeed(`<rss><channel><item><title>Banks & SMBs: AI tools</title><link>https://www.pymnts.com/a?x=1&y=2</link>
    <pubDate>Thu, 11 Dec 2026 10:00:00 +0000</pubDate></item></channel></rss>`);
  assert.equal(items[0].title, "Banks & SMBs: AI tools");
  assert.equal(items[0].link, "https://www.pymnts.com/a?x=1&y=2");
});

test("a dead, slow or junk feed is reported, never thrown", async () => {
  const dead = await fetchFeed(src(), async () => new Response("nope", { status: 503 }));
  assert.equal(dead.health.ok, false);
  assert.match(dead.health.error, /503/);
  const junk = await fetchFeed(src(), async () => new Response("<html><body>hi</body></html>"));
  assert.equal(junk.health.ok, false);
  assert.match(junk.health.error, /RSS or Atom/);
  const slow = await fetchFeed(src(), async () => {
    const e = new Error("timed out");
    e.name = "TimeoutError";
    throw e;
  });
  assert.match(slow.health.error, /10 seconds/);
});

test("old items flag a feed as stale", async () => {
  const xml = `<rss><channel><item><title>Old</title><link>https://x.test/old</link><pubDate>Tue, 06 May 2026 10:00:00 GMT</pubDate></item></channel></rss>`;
  const { health } = await fetchFeed(src(), async () => new Response(xml));
  assert.equal(health.ok, true);
  assert.equal(health.stale, true);
});

test("canonical links drop utm_*, the fragment and trailing slashes", () => {
  assert.equal(canonicalUrl("https://OpenAI.com/index/x/?utm_source=rss&utm_medium=feed#top"), "https://openai.com/index/x");
  assert.equal(canonicalUrl("https://a.test/p/?id=4&utm_campaign=z"), "https://a.test/p?id=4");
});

test("the window keeps the last lookback_days only", () => {
  const recent = normalize({ title: "A", link: "https://a.test/1", publishedAt: "2026-12-10T00:00:00Z", excerpt: "" }, src());
  const old = normalize({ title: "B", link: "https://a.test/2", publishedAt: "2026-12-01T00:00:00Z", excerpt: "" }, src());
  const undated = normalize({ title: "C", link: "https://a.test/3", publishedAt: null, excerpt: "" }, src());
  assert.equal(inWindow(recent, NOW, 7), true);
  assert.equal(inWindow(old, NOW, 7), false);
  assert.equal(inWindow(undated, NOW, 7), false);
});

test("duplicates: same URL or 80% title overlap; the primary copy wins", () => {
  const news = normalize({ title: "OpenAI launches ChatGPT agent for small business owners", link: "https://techcrunch.com/x", publishedAt: "2026-12-11T00:00:00Z", excerpt: "" }, src({ name: "TechCrunch AI", type: "news", weight: 2 }));
  const primary = normalize({ title: "OpenAI launches ChatGPT agent for small business owners today", link: "https://openai.com/x", publishedAt: "2026-12-11T01:00:00Z", excerpt: "" }, src());
  const roundup = normalize({ title: "Other story entirely about Gemini pricing", link: "https://openai.com/x/?utm_source=newsletter", publishedAt: "2026-12-11T02:00:00Z", excerpt: "" }, src({ name: "Roundup", type: "roundup", weight: 1 }));
  assert.ok(titleOverlap(news.title, primary.title) >= 0.8);
  const kept = dedupe([news, roundup, primary]);
  assert.equal(kept.length, 1);
  assert.equal(kept[0].source, "OpenAI News");
  assert.deepEqual(kept[0].alsoCoveredBy.sort(), ["Roundup", "TechCrunch AI"]);
  assert.equal(news.status, "duplicate");
});

test("short generic titles don't merge on partial overlap", () => {
  assert.equal(titleOverlap("Gemini update", "Gemini pricing update"), 0);
});

test("history drops stories from earlier digests, but not today's (a rerun)", () => {
  const c = normalize({ title: "Copilot in Excel is now available", link: "https://m.test/a", publishedAt: "2026-12-12T00:00:00Z", excerpt: "" }, src());
  const history = { digests: { "2026-12-07": { urls: ["https://m.test/a"], titles: [] } } };
  assert.equal(seenBefore(c, history, "2026-12-14"), true);
  const byTitle = { digests: { "2026-12-07": { urls: [], titles: [titleHash("Copilot in Excel is NOW available!")] } } };
  assert.equal(seenBefore(c, byTitle, "2026-12-14"), true);
  const today = { digests: { "2026-12-14": { urls: ["https://m.test/a"], titles: [] } } };
  assert.equal(seenBefore(c, today, "2026-12-14"), false);
});

test("mission filter: exclude signals drop unless a tool or function is named", () => {
  const funding = normalize({ title: "AI startup raises $40M funding round", link: "https://a.test/f", publishedAt: "2026-12-12T00:00:00Z", excerpt: "" }, src({ type: "news" }));
  const toolFunding = normalize({ title: "QuickBooks AI maker raises money", link: "https://a.test/q", publishedAt: "2026-12-12T00:00:00Z", excerpt: "" }, src({ type: "news" }));
  const launch = normalize({ title: "ChatGPT for sales teams is now available", link: "https://a.test/c", publishedAt: "2026-12-12T00:00:00Z", excerpt: "" }, src());
  const meta = normalize({ title: "New metadata standard", link: "https://a.test/m", publishedAt: "2026-12-12T00:00:00Z", excerpt: "" }, src());
  const kept = prefilter([funding, toolFunding, launch, meta], MISSION);
  assert.equal(funding.status, "excluded");
  assert.ok(kept.includes(toolFunding));
  assert.equal(kept[0], launch, "the tool + function + signal story ranks first");
  assert.deepEqual(meta.matches.tools, [], '"Meta" must not match "metadata"');
  assert.deepEqual(matchFunctions("We help with finance", MISSION.businessFunctions), ["bookkeeping and finance"]);
});

test("rank: actionable × weight, 6 or more, at most max_items, same story once", () => {
  const mk = (title, actionable, weight, type = "primary", story = "") => {
    const c = normalize({ title, link: `https://a.test/${encodeURIComponent(title)}`, publishedAt: "2026-12-12T00:00:00Z", excerpt: "" }, src({ name: title, weight, type }));
    return Object.assign(c, { actionable, story, scoredBy: "claude", summary: `${title} summary.` });
  };
  const a = mk("Alpha launch for owners", 9, 1);
  const b = mk("Bravo pricing for teams", 7, 3);
  const c = mk("Charlie tool for offices", 8, 2);
  const low = mk("Delta research results", 5, 3);
  const dupNews = mk("Bravo coverage in the press", 9, 2, "news", "bravo-pricing");
  b.story = "bravo-pricing";
  const items = rank([a, b, c, low, dupNews], 2);
  assert.deepEqual(items.map((i) => i.title), ["Bravo pricing for teams", "Charlie tool for offices"]);
  assert.equal(low.status, "below-threshold");
  assert.equal(a.status, "over-limit");
  assert.equal(dupNews.status, "same-story", "the news copy of a primary story is dropped");
});

test("the digest: two sections, each story in the exact four-field format", () => {
  const c = Object.assign(normalize({ title: "Gemini in Sheets", link: "https://blog.google/x/", publishedAt: "2026-12-12T00:00:00Z", excerpt: "e" }, src({ name: "Google Workspace Blog" })), {
    summary: "Google made X available.\nIt costs $Y.",
  });
  const f = Object.assign(normalize({ title: "Small models beat big ones", link: "https://x.test/paper", publishedAt: "2026-12-12T00:00:00Z", excerpt: "e" }, src({ name: "Import AI" })), {
    summary: "A paper found Z.",
  });
  const label = windowLabel("2026-12-07", "2026-12-14");
  assert.equal(
    digestMarkdown(label, [c], [f]),
    "# AI Radar: Dec 7 to Dec 14, 2026\n\n## Ready to use\n\n### Gemini in Sheets\n- **Summary:** Google made X available. It costs $Y.\n- **Source:** Google Workspace Blog\n- **Link:** https://blog.google/x\n\n" +
      "## On the frontier\n\n### Small models beat big ones\n- **Summary:** A paper found Z.\n- **Source:** Import AI\n- **Link:** https://x.test/paper\n"
  );
  assert.match(digestMarkdown(label, [c]), /## On the frontier\n\n_Nothing scored 6 or higher this week\._\n$/);
  assert.equal(windowLabel("2026-12-28", "2027-01-04"), "Dec 28, 2026 to Jan 4, 2027");
  assert.equal(centralDay(new Date("2026-12-15T03:00:00Z")), "2026-12-14", "Sunday night in Texas is still the 14th");
  assert.equal(addDays("2026-12-14", -7), "2026-12-07");
});

test("config: a bad source is reported, the rest load", () => {
  const { sources, problems } = parseSources(`sources:
  - { name: Good, url: https://a.test/feed, type: primary, weight: 3 }
  - { name: Bad type, url: https://b.test/feed, type: blog, weight: 2 }
  - { name: Paused, url: https://c.test/feed, type: news, weight: 1, enabled: false }`);
  assert.equal(sources.length, 2);
  assert.equal(sources[1].enabled, false);
  assert.match(problems[0], /Bad type/);
  assert.equal(MISSION.maxItems, 2);
});

test("scoring falls back to the feed excerpt when there is no scores file", () => {
  const c = normalize({ title: "ChatGPT for sales is now available", link: "https://a.test/z", publishedAt: "2026-12-12T00:00:00Z", excerpt: "<p>Excerpt text.</p>" }, src());
  prefilter([c], MISSION);
  const out = applyScores([c], null);
  assert.match(out.error, /no scores file/);
  assert.equal(c.scoredBy, "fallback");
  assert.equal(c.summary, "Excerpt text.");
  assert.ok(c.actionable >= 6, "a tool + function + signal story still clears the bar");
});

test("a broken scores file falls back too, and says why", () => {
  const a = normalize({ title: "A", link: "https://a.test/a", publishedAt: "2026-12-12T00:00:00Z", excerpt: "x" }, src());
  assert.match(applyScores([a], "{ not json").error, /isn't valid JSON/);
  assert.match(applyScores([a], JSON.stringify({ items: [{ id: a.id }] })).error, /expected shape/);
  assert.equal(a.scoredBy, "fallback");
});

test("scores map back by id, are clamped, and a missing story falls back", () => {
  const c = normalize({ title: "Copilot", link: "https://a.test/y", publishedAt: "2026-12-12T00:00:00Z", excerpt: "x" }, src());
  const d = normalize({ title: "Other", link: "https://a.test/w", publishedAt: "2026-12-12T00:00:00Z", excerpt: "Feed words." }, src());
  const raw = JSON.stringify({ model: "claude-test", items: [{ id: c.id, actionable: 14, summary: "Microsoft shipped Y.", story: "microsoft-y" }] });
  const out = applyScores([c, d], raw);
  assert.equal(out.model, "claude-test");
  assert.match(out.error, /1 stories came back without a score/);
  assert.equal(c.actionable, 10);
  assert.equal(c.summary, "Microsoft shipped Y.");
  assert.equal(c.scoredBy, "claude");
  assert.equal(d.scoredBy, "fallback");
});

test("the to-score file carries the mission, the output path and every story", () => {
  const c = normalize({ title: "Gemini in Sheets", link: "https://a.test/g", publishedAt: "2026-12-12T00:00:00Z", excerpt: "<p>Rolling out.</p>" }, src());
  const req = scoringRequest([c], MISSION, "radar/work/2026-12-14.scores.json");
  assert.equal(req.writeScoresTo, "radar/work/2026-12-14.scores.json");
  assert.match(req.instructions, /Mission: Help SMBs\./);
  assert.match(req.instructions, /QuickBooks/);
  assert.match(req.instructions, /inside the software and workflows a company already uses/, "Blake's top kind of frontier story");
  assert.match(req.instructions, /practical or affordable to put into a business now/, "and the other one");
  assert.deepEqual(req.stories[0], { id: c.id, lane: "ready", source: "OpenAI News", sourceType: "primary", published: "2026-12-12", title: "Gemini in Sheets", excerpt: "Rolling out." });
});

test("a whole run: collect, Claude's scores file, finish", async () => {
  const root = mkdtempSync(path.join(os.tmpdir(), "radar-run-"));
  mkdirSync(path.join(root, "radar"));
  writeFileSync(path.join(root, "radar/sources.yaml"), "sources:\n  - { name: OpenAI News, url: https://a.test/feed, type: primary, weight: 3 }\n  - { name: Down, url: https://b.test/feed, type: news, weight: 1 }\n");
  writeFileSync(
    path.join(root, "radar/mission.yaml"),
    "mission: Help SMBs.\naudience: Owners.\nbusiness_functions: [sales]\ntools_smbs_use: [ChatGPT]\ninclude_signals: [now available]\nexclude_signals: [funding round]\nmax_items: 5\nlookback_days: 7\n"
  );
  const rss = `<rss version="2.0"><channel>
    <item><title>ChatGPT for sales is now available</title><link>https://a.test/one</link><pubDate>Sat, 12 Dec 2026 10:00:00 GMT</pubDate><description>Sales teams can use it today.</description></item>
    <item><title>OpenAI benchmark paper</title><link>https://a.test/two</link><pubDate>Fri, 11 Dec 2026 10:00:00 GMT</pubDate><description>A research note.</description></item>
    <item><title>Old news</title><link>https://a.test/old</link><pubDate>Mon, 01 Dec 2026 10:00:00 GMT</pubDate><description>Too old.</description></item>
  </channel></rss>`;
  const fetchImpl = async (url) => (String(url).startsWith("https://a.test") ? new Response(rss, { status: 200 }) : new Response("no", { status: 503 }));
  const store = new LocalStore(root);

  const collected = await collectRadar({ trigger: "scheduled", now: NOW, store, fetchImpl });
  assert.equal(collected.date, "2026-12-14");
  assert.equal(collected.candidates, 2, "the old item is outside the window");
  assert.deepEqual(collected.feedsFailed, ["Down"]);
  const request = JSON.parse(readFileSync(path.join(root, collected.toScoreFile), "utf8"));
  assert.equal(request.writeScoresTo, collected.scoresFile);
  const one = request.stories.find((s) => s.title.startsWith("ChatGPT"));
  const two = request.stories.find((s) => s.title.startsWith("OpenAI benchmark"));
  assert.ok(one && two);

  // What the weekly task's Claude writes.
  writeFileSync(
    path.join(root, collected.scoresFile),
    JSON.stringify({ model: "claude-test", items: [{ id: one.id, actionable: 8, summary: "OpenAI made ChatGPT for sales available.", story: "openai-chatgpt-sales" }, { id: two.id, actionable: 2, summary: "A paper.", story: "openai-paper" }] })
  );
  const done = await finishRadar({ store });
  assert.equal(done.items, 1);
  assert.match(done.markdown, /### ChatGPT for sales is now available\n- \*\*Summary:\*\* OpenAI made ChatGPT for sales available\.\n/);
  assert.ok(done.warnings.some((w) => /Down/.test(w)));

  const json = JSON.parse(readFileSync(path.join(root, "radar/digests/2026-12-14.json"), "utf8"));
  assert.equal(json.trigger, "scheduled");
  assert.equal(json.model, "claude-test");
  assert.equal(json.scoringError, null);
  assert.equal(json.items[0].scoredBy, "claude");
  assert.equal(json.counts["below-threshold"], 1);
  const history = JSON.parse(readFileSync(path.join(root, "radar/history.json"), "utf8"));
  assert.deepEqual(history.digests["2026-12-14"].urls, ["https://a.test/one"]);
  assert.ok(!existsSync(path.join(root, "radar/work/2026-12-14.state.json")), "work files are cleared");

  // A rerun the same day doesn't reuse an old scores file, and finishes from the feed text.
  writeFileSync(path.join(root, "radar/work/2026-12-14.scores.json"), "{}");
  await collectRadar({ now: NOW, store, fetchImpl });
  assert.ok(!existsSync(path.join(root, "radar/work/2026-12-14.scores.json")));
  const rerun = await finishRadar({ store });
  assert.match(rerun.warnings[0], /no scores file/);
  await assert.rejects(finishRadar({ store }), /radar:collect/);
});
