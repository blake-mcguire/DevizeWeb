/**
 * The radar's "On the frontier" lane: reading a week of Hacker News, choosing which
 * stories Claude scores (two pools), Claude moving a story between sections, ranking
 * each section, and filling thin stories from their articles. No network: fake fetches.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { articleText, enrichExcerpts, isThin } from "../src/lib/radar/article.ts";
import { parseMission, parseSources } from "../src/lib/radar/config.ts";
import { fetchFeed, hackerNewsUrl, parseHackerNews } from "../src/lib/radar/feeds.ts";
import { normalize, rankLanes, selectForScoring } from "../src/lib/radar/pipeline.ts";
import { applyScores } from "../src/lib/radar/score.ts";

const MISSION = parseMission(`
mission: Help SMBs.
audience: Owners.
business_functions: [sales]
tools_smbs_use: [ChatGPT]
include_signals: [now available]
exclude_signals: [research paper, funding round]
max_items: 2
lookback_days: 7
frontier:
  max_items: 2
  topics: [AI, LLM, agents, model]
  signals: [paper, benchmark, open weights]
  exclude_signals: [lawsuit]
`);

const ready = { name: "OpenAI News", url: "https://x.test/feed", type: "primary", weight: 3, enabled: true, lane: "ready", topicsOnly: false };
const hn = { name: "Hacker News", url: "https://hn.algolia.com/api/v1/search_by_date?tags=story&numericFilters=points>100", type: "news", weight: 2, enabled: true, lane: "frontier", topicsOnly: true };
const blog = { name: "Simon Willison", url: "https://y.test/atom", type: "news", weight: 3, enabled: true, lane: "frontier", topicsOnly: false };
const story = (title, source, over = {}) =>
  normalize({ title, link: `https://s.test/${encodeURIComponent(title)}`, publishedAt: "2026-12-12T00:00:00Z", excerpt: over.excerpt ?? "Some text.", points: over.points }, source);

test("sources.yaml: lane and topics_only, with a bad lane reported", () => {
  const { sources, problems } = parseSources(`sources:
  - { name: HN, url: https://hn.algolia.com/api/v1/search_by_date?tags=story, type: news, weight: 2, lane: frontier, topics_only: true }
  - { name: Shop, url: https://a.test/feed, type: primary, weight: 3 }
  - { name: Odd, url: https://b.test/feed, type: news, weight: 1, lane: sideways }`);
  assert.deepEqual(sources.map((s) => [s.name, s.lane, s.topicsOnly]), [["HN", "frontier", true], ["Shop", "ready", false], ["Odd", "ready", false]]);
  assert.match(problems[0], /Odd: lane must be ready or frontier/);
  assert.equal(MISSION.frontier.maxItems, 2);
  assert.ok(parseMission("mission: x").frontier.topics.includes("LLM"), "defaults when mission.yaml has no frontier section");
});

test("Hacker News: the week's window is added and hits become stories", async () => {
  const url = hackerNewsUrl(hn.url, new Date("2026-12-07T00:00:00Z"));
  const u = new URL(url);
  assert.equal(u.searchParams.get("numericFilters"), "points>100,created_at_i>1796601600");
  assert.equal(u.searchParams.get("hitsPerPage"), "1000");

  const items = parseHackerNews({
    hits: [
      { objectID: "1", title: "Show HN: An open weights agent", url: "https://ex.test/agent", created_at: "2026-12-12T10:00:00Z", points: 420, num_comments: 99 },
      { objectID: "2", title: "Ask HN: How do you use LLMs at work?", url: null, created_at: "2026-12-11T10:00:00Z", points: 300, num_comments: 500, story_text: "<p>Curious.</p>" },
      { objectID: "3", title: null },
    ],
  });
  assert.equal(items.length, 2);
  assert.deepEqual(items[0], {
    title: "Show HN: An open weights agent",
    link: "https://ex.test/agent",
    publishedAt: "2026-12-12T10:00:00.000Z",
    excerpt: "Hacker News: 420 points, 99 comments.",
    points: 420,
  });
  assert.equal(items[1].link, "https://news.ycombinator.com/item?id=2", "a text post links to its discussion");

  let asked = "";
  const fake = async (u) => {
    asked = String(u);
    return new Response(JSON.stringify({ hits: [] }), { status: 200, headers: { "content-type": "application/json" } });
  };
  const { items: none, health } = await fetchFeed(hn, fake, { since: new Date("2026-12-07T00:00:00Z") });
  assert.match(asked, /created_at_i%3E1796601600/);
  assert.equal(none.length, 0);
  assert.equal(health.ok, true);
  assert.equal(health.stale, false, "a quiet week on Hacker News isn't a broken feed");
  assert.equal(health.error, null);
});

test("two pools: ready stories, and frontier ones from frontier feeds, HN and research posts", () => {
  const product = story("ChatGPT sales tool now available", ready);
  const research = story("OpenAI research paper on agents", ready); // product exclude, frontier signal: moves over
  const plain = story("OpenAI office opens in Paris", ready);
  const hnAi = story("New LLM agents framework", hn, { points: 600 });
  const hnOff = story("A history of the bicycle", hn, { points: 900 });
  const hnSued = story("AI company lawsuit filed", hn, { points: 300 });
  const post = story("Notes on a model release", blog);
  const picked = selectForScoring([product, research, plain, hnAi, hnOff, hnSued, post], MISSION);

  assert.deepEqual(
    picked.slice(0, 2).map((c) => c.title),
    ["ChatGPT sales tool now available", "OpenAI office opens in Paris"],
    "the ready pool comes first"
  );
  assert.deepEqual(
    picked
      .slice(2)
      .map((c) => c.title)
      .sort(),
    ["New LLM agents framework", "Notes on a model release", "OpenAI research paper on agents"]
  );
  assert.equal(research.lane, "frontier");
  assert.equal(product.lane, "ready");
  assert.equal(hnOff.status, "excluded");
  assert.match(hnOff.note, /No frontier topic/);
  assert.match(hnSued.note, /lawsuit/);
  assert.ok(hnAi.prefilterScore > post.prefilterScore, "600 HN points outrank a quiet blog post");
});

test("no one source fills the frontier pool; spare seats go back to the best leftovers", async () => {
  const { FRONTIER_CANDIDATES, FRONTIER_PER_AGGREGATOR, FRONTIER_PER_SOURCE } = await import("../src/lib/radar/pipeline.ts");
  const hnStories = Array.from({ length: 40 }, (_, i) => story(`HN AI agents thread ${i}`, hn, { points: 2000 - i }));
  const blogStories = Array.from({ length: 12 }, (_, i) => story(`Simon on a new model ${i}`, blog));
  const hf = { ...blog, name: "Hugging Face Blog", weight: 2 };
  const hfStories = Array.from({ length: 3 }, (_, i) => story(`An open weights model release ${i}`, hf));
  const lab = { ...blog, name: "Google Research Blog", weight: 1 };
  const quietLab = story("Nested learning for continual memory", lab); // no topic words: lowest score
  const pool = selectForScoring([...hnStories, ...blogStories, ...hfStories, quietLab], MISSION);
  const count = (name) => pool.filter((c) => c.source === name).length;
  assert.equal(pool.length, FRONTIER_CANDIDATES);
  assert.equal(count("Hugging Face Blog"), 3, "the research blog gets its seats");
  assert.equal(count("Google Research Blog"), 1, "every frontier source's best story gets a seat");
  assert.ok(count("Hacker News") >= FRONTIER_PER_AGGREGATOR && count("Simon Willison") >= FRONTIER_PER_SOURCE);

  const quiet = selectForScoring(Array.from({ length: 12 }, (_, i) => story(`Simon on a new model ${i}`, blog)), MISSION);
  assert.equal(quiet.length, 12, "a quiet week: the limit gives way rather than leave seats empty");
});

test("no one product source fills the 40 ready-to-use seats; spare seats go back in a quiet week", async () => {
  const { LLM_CANDIDATES, READY_PER_SOURCE } = await import("../src/lib/radar/pipeline.ts");
  const zapier = { ...ready, name: "Zapier Blog", weight: 2 };
  // Listicles that name tools and functions: they top the prefilter.
  const lists = Array.from({ length: 20 }, (_, i) => story(`The best ChatGPT sales tools now available, part ${i}`, zapier));
  const others = Array.from({ length: 40 }, (_, i) => story(`Sales update number ${i}`, { ...ready, name: `Vendor ${i % 8}`, weight: 1 }));
  const pool = selectForScoring([...lists, ...others], MISSION).filter((c) => c.lane === "ready");
  assert.equal(pool.length, LLM_CANDIDATES);
  assert.equal(pool.filter((c) => c.source === "Zapier Blog").length, READY_PER_SOURCE);
  assert.match(lists[READY_PER_SOURCE].note, /Over the limit of 8 stories from Zapier Blog/);
  assert.equal(others[39].status, "not-scored", "the ready pool keeps 32 of the 40 other stories");
  assert.match(others[39].note, /Outside the top 40/);

  const quiet = selectForScoring(
    Array.from({ length: 12 }, (_, i) => story(`The best ChatGPT sales tools now available, part ${i}`, zapier)),
    MISSION
  );
  assert.equal(quiet.length, 12, "a quiet week: the limit gives way rather than leave seats empty");
});

test("Claude can move a story to the other section, and each section ranks on its own", () => {
  const a = story("Ready one", ready);
  const b = story("Ready two", ready);
  const c = story("Ready three", ready);
  const d = story("Frontier paper", blog);
  d.lane = "frontier";
  const e = story("Actually a shipped product", blog);
  e.lane = "frontier";
  const raw = JSON.stringify({
    items: [
      { id: a.id, lane: "ready", actionable: 9, summary: "A.", story: "a" },
      { id: b.id, lane: "ready", actionable: 8, summary: "B.", story: "b" },
      { id: c.id, lane: "ready", actionable: 7, summary: "C.", story: "c" },
      { id: d.id, lane: " Frontier ", actionable: 8, summary: "D.", story: "d" },
      { id: e.id, lane: "ready", actionable: 6, summary: "E.", story: "e" },
    ],
  });
  applyScores([a, b, c, d, e], raw);
  assert.equal(e.lane, "ready", "moved by Claude");
  assert.equal(d.lane, "frontier", "an odd spelling of the lane still counts");
  const { ready: r, frontier: f } = rankLanes([a, b, c, d, e], MISSION);
  assert.deepEqual(r.map((x) => x.title), ["Ready one", "Ready two"], "max_items 2 for ready");
  assert.deepEqual(f.map((x) => x.title), ["Frontier paper"]);
  assert.equal(c.status, "over-limit");
});

test("the same story in both sections is kept once", () => {
  const a = story("OpenAI ships agents", ready);
  const b = story("Inside OpenAI's agents launch", blog);
  b.lane = "frontier";
  applyScores([a, b], JSON.stringify({ items: [{ id: a.id, actionable: 8, summary: "A.", story: "openai-agents" }, { id: b.id, lane: "frontier", actionable: 9, summary: "B.", story: "openai-agents" }] }));
  const { ready: r, frontier: f } = rankLanes([a, b], MISSION);
  assert.equal(r.length + f.length, 1);
});

test("article text: description and real paragraphs, no menus or scripts", () => {
  const html = `<html><head><meta property="og:description" content="A new agent framework &amp; why it matters."></head>
    <body><nav><p>Home About Pricing Blog Careers Contact Login Signup and more links here</p></nav>
    <article><script>var x = "<p>not this paragraph, it is inside a script tag and long</p>";</script>
    <p>Short.</p>
    <p>The framework lets a model call tools in parallel, which cut task time by half in their tests.</p>
    <p>It is open source under the MIT license and runs on a laptop with a 7B model.</p></article></body></html>`;
  assert.equal(
    articleText(html),
    "A new agent framework & why it matters. The framework lets a model call tools in parallel, which cut task time by half in their tests. It is open source under the MIT license and runs on a laptop with a 7B model."
  );
});

test("thin stories are filled from their articles; refusals and non-HTML are left alone", async () => {
  const thin = story("An HN link", hn, { excerpt: "Hacker News: 420 points, 99 comments.", points: 420 });
  const pdf = story("A PDF", hn, { excerpt: "Hacker News: 300 points, 10 comments." });
  const blocked = story("Blocked", hn, { excerpt: "Hacker News: 200 points, 5 comments." });
  const full = story("Already long", blog, { excerpt: "x".repeat(400) });
  const page = `<meta name="description" content="${"Real description of the work. ".repeat(4)}"><p>${"A paragraph with the details of what they built. ".repeat(3)}</p>`;
  const asked = [];
  const fake = async (url) => {
    asked.push(String(url));
    if (url === thin.link) return new Response(page, { status: 200, headers: { "content-type": "text/html; charset=utf-8" } });
    if (url === pdf.link) return new Response("%PDF", { status: 200, headers: { "content-type": "application/pdf" } });
    return new Response("no", { status: 403, headers: { "content-type": "text/html" } });
  };
  assert.equal(isThin(thin), true);
  assert.equal(isThin(full), false);
  assert.equal(await enrichExcerpts([thin, pdf, blocked, full], fake), 1);
  assert.ok(!asked.includes(full.link), "a story with enough text isn't fetched");
  assert.match(thin.excerpt, /^Real description of the work\..*details of what they built\..* Hacker News: 420 points, 99 comments\.$/);
  assert.equal(pdf.excerpt, "Hacker News: 300 points, 10 comments.");
  assert.equal(blocked.excerpt, "Hacker News: 200 points, 5 comments.");
});

// ---------------------------------------------------------------------------
// Industry angles: Claude's ideas for specific automations, by kind of business.
// ---------------------------------------------------------------------------

test("angles: well-formed ones kept (at most 3), malformed ones dropped, the rest of the file still used", async () => {
  const { cleanAngles } = await import("../src/lib/radar/score.ts");
  const a = story("Realtime voice model", blog);
  const b = story("Something minor", blog);
  const angle = (n) => ({ industry: `Industry ${n}`, idea: `An agent inside the ${n} system that does the follow-up work.` });
  applyScores(
    [a, b],
    JSON.stringify({
      items: [
        { id: a.id, lane: "frontier", actionable: 8, summary: "A.", story: "a", angles: [angle(1), { industry: "No idea" }, "junk", angle(2), angle(3), angle(4)] },
        { id: b.id, lane: "frontier", actionable: 3, summary: "B.", story: "b", angles: "not a list" },
      ],
    })
  );
  assert.deepEqual(a.angles.map((x) => x.industry), ["Industry 1", "Industry 2", "Industry 3"]);
  assert.deepEqual(b.angles, []);
  assert.equal(b.summary, "B.", "a bad angles field doesn't throw the story away");
  assert.deepEqual(cleanAngles([{ industry: "  Law   firms ", idea: " Drafts\nengagement letters. " }]), [{ industry: "Law firms", idea: "Drafts engagement letters." }]);
});

test("angles: the instructions ask for them, with the industries from mission.yaml", async () => {
  const { scoringRequest } = await import("../src/lib/radar/score.ts");
  const m = parseMission("mission: x\nindustries: [Accounting firms, Law firms]");
  assert.deepEqual(m.industries, ["Accounting firms", "Law firms"]);
  assert.ok(parseMission("mission: x").industries.length > 5, "a default list when mission.yaml has none");
  const req = scoringRequest([story("X", blog)], m, "radar/work/x.scores.json");
  assert.match(req.instructions, /- angles: for each story you score 6 or higher/);
  assert.match(req.instructions, /preferring these: Accounting firms; Law firms\./);
  assert.match(req.instructions, /document request cycle/);
  assert.match(req.instructions, /realtime voice model good enough to run a phone receptionist/);
  assert.ok(Array.isArray(req.example.items[0].angles));
});

test("angles: their own digest section, a line per angle in Telegram", async () => {
  const { digestMarkdown } = await import("../src/lib/radar/digest.ts");
  const { telegramMessages } = await import("../src/lib/radar/telegram.ts");
  const v = Object.assign(story("Realtime voice API", blog), {
    summary: "A voice model shipped.",
    angles: [{ industry: "Dental practices", idea: "A phone receptionist that books & confirms cleanings." }],
  });
  const md = digestMarkdown("Dec 7 to Dec 14, 2026", [], [v]);
  assert.match(md, /## On the frontier\n\n### Realtime voice API\n- \*\*Summary:\*\* A voice model shipped\.\n/);
  assert.match(md, /## Industry angles\n\n_Claude's ideas[^\n]*_\n\n### Realtime voice API\n- \*\*Dental practices:\*\* A phone receptionist that books & confirms cleanings\.\n/);
  assert.doesNotMatch(digestMarkdown("x", [], [Object.assign(story("Y", blog), { summary: "Y." })]), /Industry angles/);
  const [msg] = telegramMessages({ label: "x", items: [], frontier: [v] });
  assert.match(msg, /<i>Simon Willison<\/i>\n<b>Angle, Dental practices:<\/b> A phone receptionist that books &amp; confirms cleanings\./);
});

test("angles: publishing is blocked if the post repeats one, and the editor gets them as notes", async () => {
  const { aiSummaryMatches, radarAiText } = await import("../src/lib/blog/checks.ts");
  const idea = "An agent inside the firm's client portal tracks which files each client still owes and sends reminders.";
  const aiText = radarAiText([{ title: "Portal agents", summary: "Short.", angles: [{ industry: "Accounting firms", idea }] }]);
  assert.deepEqual(aiSummaryMatches(`My intro. ${idea} My outro.`, aiText), ["Portal agents (angle for Accounting firms)"]);
  assert.deepEqual(aiSummaryMatches("A post in my own words about chasing client paperwork.", aiText), []);

  const { mkdtempSync, mkdirSync, writeFileSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const { join } = await import("node:path");
  const { LocalStore } = await import("../src/lib/repo-store.ts");
  const { radarNotes } = await import("../src/lib/blog/admin-posts.ts");
  const root = mkdtempSync(join(tmpdir(), "radar-notes-"));
  mkdirSync(join(root, "radar/digests"), { recursive: true });
  const scored = { ...story("Portal agents", blog), summary: "A summary.", scoredBy: "claude", angles: [{ industry: "Accounting firms", idea }] };
  writeFileSync(join(root, "radar/digests/2026-12-14.json"), JSON.stringify({ items: [], frontier: [scored], candidates: [scored] }));
  const notes = await radarNotes(new LocalStore(root), { radarDigest: "2026-12-14", sources: [{ url: scored.link }, { url: "https://elsewhere.test/" }] });
  assert.deepEqual(notes, [{ title: "Portal agents", source: "Simon Willison", summary: "A summary.", angles: [{ industry: "Accounting firms", idea }] }]);
  assert.deepEqual(await radarNotes(new LocalStore(root), { radarDigest: "", sources: [{ url: scored.link }] }), []);
});
