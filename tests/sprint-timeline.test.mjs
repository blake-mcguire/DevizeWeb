/**
 * The Sprint roadmap's copy and its board (src/lib/sprint-timeline.ts), against Blake's sprint
 * timeline spec and the page's word rules.
 * Run with: npm test
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { AXIS_DAYS, SPRINT_TIMELINE, dayAt, planOnBoard } from "../src/lib/sprint-timeline.ts";
import { SPRINT_FAQ, WHAT_YOU_GET } from "../src/lib/offer-copy.ts";

const { steps } = SPRINT_TIMELINE;
const all = JSON.stringify(SPRINT_TIMELINE);

test("five steps, in order, each saying what we need from you and what you get", () => {
  assert.deepEqual(
    steps.map((s) => s.label),
    ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5"]
  );
  for (const s of steps) {
    assert.ok(s.needs.length >= 1 && s.needs.length <= 3, `${s.label} needs ${s.needs.length} things`);
    assert.ok(s.gets.length >= 1 && s.gets.length <= 4, `${s.label} makes ${s.gets.length} things`);
    assert.match(s.time, /^~/);
  }
  assert.equal(SPRINT_TIMELINE.totals.length, 3);
  // "What you never have to do" left the page (17 Dec 2026): its three points were said elsewhere.
  assert.equal("never" in SPRINT_TIMELINE, false);
});

test("the steps' days follow on from each other and never overlap", () => {
  let last = 0;
  for (const s of steps) {
    const first = "at" in s.plan ? s.plan.at : s.plan.from;
    const end = "at" in s.plan ? s.plan.at : s.plan.to;
    assert.ok(first > last, `${s.label} starts after the step before it ends`);
    assert.ok(end >= first);
    last = end;
  }
  assert.ok(last < AXIS_DAYS.at(-1), "the last step sits on the board");
});

test("the board's day axis runs from 0 to 1, always forward, with equal columns", () => {
  assert.equal(dayAt(AXIS_DAYS[0]), 0);
  assert.equal(dayAt(AXIS_DAYS.at(-1)), 1);
  AXIS_DAYS.forEach((day, i) => assert.equal(dayAt(day), i / (AXIS_DAYS.length - 1)));
  for (let d = 1; d < AXIS_DAYS.at(-1); d++) assert.ok(dayAt(d + 1) > dayAt(d), `Day ${d + 1} sits after Day ${d}`);
  assert.equal(dayAt(-5), 0);
  assert.equal(dayAt(500), 1);
});

test("every bar sits inside the board, and the bars never overlap", () => {
  let last = 0;
  for (const s of steps) {
    const p = planOnBoard(s.plan);
    const start = "at" in p ? p.at : p.start;
    const end = "at" in p ? p.at : p.end;
    assert.ok(start >= last && end <= 1 && start <= end, `${s.label} runs ${start} to ${end}`);
    if (!("at" in p)) assert.ok(end - start > 0.05, `${s.label}'s bar is wide enough to see`);
    last = end;
  }
});

test("plain words: the standard swaps are made and there are no em dashes", () => {
  assert.doesNotMatch(all, /—/);
  assert.doesNotMatch(all, /P&L|\bupfront\b|verif|invoic|bottleneck|constraint/i);
  assert.doesNotMatch(all, /\brecurring\b/i);
});

test("the kickoff deposit is left for the terms (Blake, 16 Dec 2026)", () => {
  assert.doesNotMatch(all, /deposit/i);
  assert.equal(steps[0].cost.value, "$0");
});

test("the only promise is the guarantee, word for word", () => {
  assert.match(all, /If we don't save you money, you don't pay us\./);
  // The fine print, where the guarantee's wording was, is left for the terms (Blake, 16 Dec 2026): no other
  // promise, and no amount, is made here.
  assert.equal("finePrint" in SPRINT_TIMELINE, false);
  assert.doesNotMatch(all, /guarantee/i);
  // Nothing after the Sprint is sold here: a retainer only comes up as one you never pay.
  assert.equal(all.match(/retainer/gi)?.length, all.match(/no retainer/gi)?.length);
  assert.doesNotMatch(all, /monthly plan|ongoing plan|subscribe/i);
});

test("the animations carry no amounts, percentages or figures", () => {
  for (const s of steps) {
    const scene = JSON.stringify(s.scene);
    assert.doesNotMatch(scene, /[$%]/, `${s.label}'s animation has no amounts`);
    // "Fix #1" is a rank in the spec's own roadmap, not a figure. The scores are bar lengths, never
    // printed. Nothing else has a digit.
    const printed = scene.replace(/"(value|feasibility)":[\d.]+/g, "").replace("Fix #1", "");
    assert.doesNotMatch(printed, /\d/, `${s.label}'s animation has no figures`);
  }
});

test("the process, as Blake set it out (16 Dec 2026): the map first, then ideas from documents, then your team", () => {
  // Step 1 maps the business as pieces: systems, people and vendors, and says so.
  const [map, shortlist, roadmap] = steps;
  assert.equal(map.scene.show.kind, "map");
  assert.deepEqual(
    map.scene.show.groups.map((g) => g.kind),
    ["systems", "people", "vendors", "work"]
  );
  assert.match(SPRINT_TIMELINE.subhead, /^First we map your business: the systems you use, the people who run them and the vendors you pay\./);
  assert.match(map.headline, /map your business/);
  // Step 2's "what happens" is Blake's own text (16 Dec 2026): his line items, his two scores and his yes or no.
  assert.match(shortlist.lead, /^We go through your profit and loss report and vendor bills and turn line items into automation opportunities/);
  assert.match(shortlist.lead, /you give a simple yes or no to each\.$/);
  // Step 2: a scored shortlist, and on Day 7 the owner gives a simple yes or no to each (Blake, 16 Dec 2026).
  assert.equal(shortlist.scene.show.kind, "shortlist");
  const ideas = shortlist.scene.show.ideas;
  assert.ok(ideas.every((i) => i.value > 0 && i.value <= 1 && i.feasibility > 0 && i.feasibility <= 1 && /^from /.test(i.from)));
  assert.deepEqual([...new Set(ideas.map((i) => i.call))].sort(), ["no", "yes"]);
  // A fixed fee that won't go down isn't a saving, however feasible: the no is the easy, low-value one.
  const no = ideas.find((i) => i.call === "no");
  assert.ok(no.feasibility > no.value && ideas.every((i) => i.call === "no" || i.value > no.value));
  // Step 3: only then the team, and just the systems involved; what we dropped stays on the roadmap.
  assert.match(roadmap.lead, /^Only now do we talk to your team/);
  assert.equal(roadmap.scene.show.kind, "scan");
  assert.ok(roadmap.scene.show.systems.some((s) => s.involved) && roadmap.scene.show.systems.some((s) => !s.involved));
  assert.equal(roadmap.scene.show.items.filter((i) => i.dropped).length, 1);
  // No promise about passwords: setting up a fix may mean signing in to a system (Blake, 16 Dec 2026).
  assert.doesNotMatch(all, /password/i);
});

test("the Sprint's what-you-get list and FAQ make no promise about passwords", () => {
  // Setting up a fix may mean signing in to a system (Blake, 16 Dec 2026); the access item's clause came out 17 Dec.
  const text = JSON.stringify([WHAT_YOU_GET, SPRINT_FAQ]);
  assert.doesNotMatch(text, /password/i);

});
