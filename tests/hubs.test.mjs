/**
 * The industry hubs: the files, the rules for what goes live, what
 * the admin pushes to GitHub (only what the site shows; private notes stay on the Mac),
 * and what the public pages read. No network and no real pushes: a temp folder and a store that records them.
 */
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { normalizeMeta, parsePostFile, serializePostFile } from "../src/lib/blog/frontmatter.ts";
import { deleteIdea, readAdminHub, saveHub, saveIdea } from "../src/lib/hubs/admin.ts";
import { HUB_INDUSTRIES } from "../src/lib/hubs/industries.ts";
import { INDUSTRIES, tradesForHub } from "../src/lib/industries.ts";
import {
  faqBlockers,
  hubBlockers,
  hubTitle,
  ideaBlockers,
  normalizeIdeaMeta,
  parseHubFile,
  parseIdeaFile,
  serializeHubFile,
  serializeIdeaFile,
} from "../src/lib/hubs/model.ts";
import { LocalStore } from "../src/lib/repo-store.ts";

const WORDS = (n) => Array.from({ length: n }, (_, i) => `word${i}`).join(" ");

class RecordingStore extends LocalStore {
  pushes = [];
  async publish(files, message) {
    this.pushes.push({ message, paths: files.map((f) => (f.content === null ? `${f.path} (deleted)` : f.path)) });
    await this.save(files);
    return { sha: "test", url: null };
  }
}

function store() {
  return new RecordingStore(mkdtempSync(path.join(os.tmpdir(), "hubs-")));
}

test("the 11 industries Blake listed, each with a unique slug and a name for the roadmap button", () => {
  // 17 Dec 2026 (Blake): ecommerce came off, for a service focus, then SaaS ("They tend to be relatively advanced").
  assert.equal(HUB_INDUSTRIES.length, 11);
  assert.equal(new Set(HUB_INDUSTRIES.map((i) => i.slug)).size, 11);
  for (const i of HUB_INDUSTRIES) assert.match(i.business, /^[A-Za-z ]+$/, i.slug);
  for (const name of ["Accounting", "Tax", "Audit", "Insurance", "Healthcare", "Logistics", "Home Services", "Construction", "Coaching", "Info Products", "Law"]) {
    assert.ok(HUB_INDUSTRIES.some((i) => i.name === name), name);
  }
});

test("hub and idea files round-trip; anything but draft: false stays private; unknown areas are dropped", () => {
  const hub = parseHubFile("law-firms", serializeHubFile({ title: "", description: "For firms.", draft: false, date: "2026-12-14", updated: "" }, "Intro *here*."));
  assert.equal(hub.meta.draft, false);
  assert.equal(hub.intro, "Intro *here*.");
  assert.equal(hubTitle(hub), "AI automation for law firms");

  const meta = normalizeIdeaMeta({ title: "Claims follow-up", areas: ["billing", "billing", "made-up"], draft: "no" });
  assert.deepEqual(meta.areas, ["billing"]);
  assert.equal(meta.draft, true, "a typo never publishes");
  const idea = parseIdeaFile("healthcare-practices", "claims", serializeIdeaFile({ ...meta, draft: false, date: "2026-12-14" }, "Body."));
  assert.equal(idea.meta.title, "Claims follow-up");
  assert.equal(idea.meta.draft, false);
});

test("the FAQ round-trips in hub.md, empty rows are dropped, and the field is left out when there are none", () => {
  const faq = [
    { question: "Does it work with our software?", answer: "First line.\n\nSecond paragraph with a [link](/what-we-do)." },
    { question: "", answer: "" },
  ];
  const text = serializeHubFile({ title: "", description: "Law.", draft: true, date: "", updated: "", faq }, "Intro.");
  const hub = parseHubFile("law-firms", text);
  assert.deepEqual(hub.meta.faq, [faq[0]], "the empty row is gone and the answer keeps its paragraphs");
  assert.equal(hub.intro, "Intro.");
  assert.doesNotMatch(serializeHubFile({ title: "", description: "Law.", draft: true, date: "", updated: "", faq: [] }, "Intro."), /faq/);
  assert.deepEqual(parseHubFile("law-firms", "---\ntitle: x\n---\n\nIntro.").meta.faq, [], "an older hub.md has no FAQ");
});

test("an FAQ is optional, but a half-written question keeps the hub from going live", () => {
  assert.deepEqual(faqBlockers([]), []);
  assert.deepEqual(faqBlockers([{ question: "Q?", answer: "A." }]), []);
  assert.match(faqBlockers([{ question: "Q?", answer: "" }])[0], /write the answer/);
  assert.match(faqBlockers([{ question: "", answer: "A." }])[0], /write the question/);
  assert.equal(hubBlockers({ description: "Yes.", faq: [{ question: "Q?", answer: " " }] }, WORDS(30), 3).length, 1);
});

test("every industry page points at a real hub, so its Blog and FAQ links have somewhere to go", () => {
  for (const i of INDUSTRIES) assert.ok(HUB_INDUSTRIES.some((h) => h.slug === i.hub), `${i.slug} -> ${i.hub}`);
  assert.deepEqual(tradesForHub("healthcare-practices").map((i) => i.slug), ["dental-clinics", "walk-in-clinics", "veterinary-clinics"]);
  assert.deepEqual(tradesForHub("home-services").map((i) => i.slug), ["hvac", "plumbing-companies"]);
  assert.deepEqual(tradesForHub("accounting-firms").map((i) => i.slug), ["accounting-firms"]);
  assert.deepEqual(tradesForHub("logistics-companies").map((i) => i.slug), ["logistics-companies"]);
  assert.deepEqual(tradesForHub("coaching-businesses"), [], "a hub with no industry page still has its own blog and FAQ");
});

test("what an idea and a hub need before they show", () => {
  assert.deepEqual(ideaBlockers({ title: "", draft: true, areas: [] }, "half a thought"), [], "a private note can be anything");
  const pub = ideaBlockers({ title: "Claims", draft: false, areas: [] }, "too short");
  assert.deepEqual(pub.length, 1);
  assert.match(pub[0], /20 words/);
  assert.deepEqual(ideaBlockers({ title: "Claims follow-up", draft: false, areas: [] }, WORDS(20)), [], "the area tags are optional");

  const hub = hubBlockers({ description: "" }, "short", 1);
  assert.equal(hub.length, 3);
  assert.deepEqual(hubBlockers({ description: "Yes." }, WORDS(30), 3), []);
});

test("admin: notes stay on the Mac, a hub goes live with its ready ideas, and live changes are pushed", async () => {
  const s = store();
  const ind = "healthcare-practices";

  const note = await saveIdea(s, { industry: ind, meta: { title: "", draft: true }, body: "dental claims outreach, automate the chase" });
  assert.equal(note.deploys, false);
  assert.match(note.slug, /^dental-claims-outreach/);

  await assert.rejects(saveHub(s, { industry: ind, action: "publish", meta: { description: "Healthcare." }, intro: WORDS(30) }), (e) => /at least 3 ideas/.test(e.details.join(" ")));

  for (const t of ["Claims follow-up for dental offices", "Recall reminders", "Intake forms"]) {
    const r = await saveIdea(s, { industry: ind, meta: { title: t, draft: false, areas: ["billing"] }, body: WORDS(25) });
    assert.equal(r.deploys, false, "the hub isn't live yet, so nothing is pushed");
  }
  await assert.rejects(saveIdea(s, { industry: ind, meta: { title: "Half done", draft: false }, body: "short" }), /Not ready/);

  const live = await saveHub(s, { industry: ind, action: "publish", meta: { description: "Healthcare." }, intro: WORDS(30) });
  assert.equal(live.live, true);
  assert.equal(s.pushes.length, 1);
  assert.equal(s.pushes[0].paths.length, 4, "hub.md and the three ready ideas");
  assert.ok(!s.pushes[0].paths.some((p) => p.includes("dental-claims-outreach")), "the private note is not pushed");
  const hub = await readAdminHub(s, ind);
  assert.equal(hub.live, true);
  assert.match(hub.meta.date, /^\d{4}-\d{2}-\d{2}$/);

  // While live: a new private note stays local; a new public idea, hiding one and deleting one are pushed.
  assert.equal((await saveIdea(s, { industry: ind, meta: { title: "Another note", draft: true }, body: "" })).deploys, false);
  const added = await saveIdea(s, { industry: ind, meta: { title: "No-show texts", draft: false, areas: ["scheduling"] }, body: WORDS(22) });
  assert.equal(added.deploys, true);
  const recall = hub.ideas.find((i) => i.slug.startsWith("recall"));
  const hidden = await saveIdea(s, { industry: ind, slug: recall.slug, baseSha: recall.sha, meta: { ...recall.meta, draft: true }, body: recall.body });
  assert.equal(hidden.deploys, true);
  assert.equal((await deleteIdea(s, ind, added.slug)).deploys, true);
  assert.match(s.pushes.at(-1).paths[0], /\(deleted\)$/);
  assert.equal((await deleteIdea(s, ind, note.slug)).deploys, false, "deleting a private note never touches GitHub");

  // A stale edit is refused.
  const intake = (await readAdminHub(s, ind)).ideas.find((i) => i.slug.startsWith("intake"));
  await assert.rejects(saveIdea(s, { industry: ind, slug: intake.slug, baseSha: "stale", meta: intake.meta, body: intake.body }), /changed since/);
  await assert.rejects(readAdminHub(s, "not-an-industry"), /Unknown industry/);
});

test("admin: the FAQ saves with the page, and a half-written question can't go to the live site", async () => {
  const s = store();
  const ind = "law-firms";
  const faq = [{ question: "Is this legal advice?", answer: "No." }];
  assert.equal((await saveHub(s, { industry: ind, action: "save", meta: { description: "Law.", faq }, intro: "Draft." })).deploys, false);
  assert.deepEqual((await readAdminHub(s, ind)).meta.faq, faq);
  for (const t of ["Intake forms", "Conflict checks", "Client updates"]) await saveIdea(s, { industry: ind, meta: { title: t, draft: false }, body: WORDS(25) });
  await assert.rejects(
    saveHub(s, { industry: ind, action: "publish", meta: { description: "Law.", faq: [...faq, { question: "Half done?", answer: "" }] }, intro: WORDS(30) }),
    (e) => /write the answer/.test(e.details.join(" "))
  );
  assert.equal(s.pushes.length, 0);
});

test("posts carry the hubs they belong to, and the field is left out when empty", () => {
  const meta = normalizeMeta({ title: "T", industries: ["law-firms", "law-firms", "Bad Slug!"] });
  assert.deepEqual(meta.industries, ["law-firms"]);
  assert.match(serializePostFile(meta, "Body"), /industries:\n {2}- "law-firms"/);
  assert.doesNotMatch(serializePostFile(normalizeMeta({ title: "T" }), "Body"), /industries/);
  assert.deepEqual(parsePostFile(serializePostFile(meta, "Body")).meta.industries, ["law-firms"]);
});

test("the public pages show live hubs and public ideas only (outside next dev)", async () => {
  const root = mkdtempSync(path.join(os.tmpdir(), "hubs-site-"));
  const hubDir = (slug) => path.join(root, "content/hubs", slug);
  mkdirSync(path.join(hubDir("law-firms"), "ideas"), { recursive: true });
  mkdirSync(hubDir("tax-firms"), { recursive: true });
  mkdirSync(path.join(root, "content/blog"), { recursive: true });
  writeFileSync(
    path.join(hubDir("law-firms"), "hub.md"),
    serializeHubFile({ title: "", description: "Law.", draft: false, date: "2026-12-14", updated: "", faq: [{ question: "Is it legal advice?", answer: "No." }] }, WORDS(30))
  );
  writeFileSync(path.join(hubDir("tax-firms"), "hub.md"), serializeHubFile({ title: "", description: "Tax.", draft: true, date: "", updated: "" }, "Draft."));
  writeFileSync(path.join(hubDir("law-firms"), "ideas/intake.md"), serializeIdeaFile({ title: "Intake", date: "2026-12-14", updated: "", draft: false, areas: ["intake"], post: "" }, WORDS(25)));
  writeFileSync(path.join(hubDir("law-firms"), "ideas/note.md"), serializeIdeaFile({ title: "Note", date: "2026-12-15", updated: "", draft: true, areas: [], post: "" }, "private"));
  writeFileSync(
    path.join(root, "content/blog/tagged.md"),
    serializePostFile(normalizeMeta({ title: "Tagged", date: "2026-12-13", draft: false, industries: ["law-firms"] }), "Body")
  );

  const cwd = process.cwd();
  process.chdir(root);
  try {
    const { faqAnswerHtml, getHubs, getPublishedHubs, ideaHtml, showsFaq } = await import("../src/lib/hubs/content.ts");
    const hubs = getHubs();
    assert.deepEqual(hubs.map((h) => h.industry), ["law-firms"], "the draft tax hub is hidden");
    assert.deepEqual(hubs[0].ideas.map((i) => i.slug), ["intake"], "the private note is hidden");
    assert.deepEqual(hubs[0].posts.map((p) => p.slug), ["tagged"]);
    assert.equal(hubs[0].lastModified, "2026-12-14");
    assert.equal(getPublishedHubs().length, 1);
    assert.match(ideaHtml(hubs[0].ideas[0]), /<p>word0/);
    assert.deepEqual(hubs[0].meta.faq, [{ question: "Is it legal advice?", answer: "No." }]);
    assert.equal(showsFaq(hubs[0]), true);
    assert.equal(showsFaq({ ...hubs[0], meta: { ...hubs[0].meta, faq: [] } }), false, "the live site never links to an empty FAQ");
    assert.match(faqAnswerHtml("See [this](/x)."), /<a href="\/x">this<\/a>/);

    // Under `next dev`, every industry has a page, written or not, and private notes show.
    const env = process.env.NODE_ENV;
    process.env.NODE_ENV = "development";
    try {
      const dev = getHubs();
      assert.equal(dev.length, HUB_INDUSTRIES.length);
      assert.deepEqual(dev.filter((h) => h.written).map((h) => h.industry).sort(), ["law-firms", "tax-firms"]);
      assert.equal(dev.find((h) => h.industry === "audit-firms").meta.draft, true, "an unwritten hub is a draft");
      assert.equal(dev.find((h) => h.industry === "law-firms").ideas.length, 2);
      assert.equal(getPublishedHubs().length, 1, "the sitemap still lists live hubs only");
      assert.equal(showsFaq(dev.find((h) => h.industry === "audit-firms")), true, "under next dev an empty FAQ shows, with a note to write it");
    } finally {
      process.env.NODE_ENV = env;
    }
  } finally {
    process.chdir(cwd);
  }
});

test("the professional firms list first, then healthcare, logistics, construction and home services (Blake, 15 Dec 2026)", () => {
  assert.deepEqual(INDUSTRIES.slice(0, 5).map((i) => i.slug), ["accounting-firms", "tax-firms", "audit-firms", "law-firms", "insurance-agencies"]);
  const groups = INDUSTRIES.map((i) => i.group);
  assert.deepEqual([...new Set(groups)], ["professional", "healthcare", "logistics", "home"], "each group is listed in one run, in order");
  assert.deepEqual(HUB_INDUSTRIES.slice(0, 5).map((i) => i.slug), ["accounting-firms", "tax-firms", "audit-firms", "law-firms", "insurance-agencies"]);
});
