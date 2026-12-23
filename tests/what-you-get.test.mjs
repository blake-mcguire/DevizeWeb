import assert from "node:assert/strict";
import test from "node:test";

import { SPRINT_ASSETS, WHAT_YOU_GET, WHAT_YOU_GET_PICTURES } from "../src/lib/offer-copy.ts";
import { SPRINT_TIMELINE } from "../src/lib/sprint-timeline.ts";

// 17 Dec 2026 (Blake): every line adds to the value equation; the section reads as a pamphlet, one column,
// "smaller text and one line"; and the lines are "GAINS for the customer", not steps or the names of things.
// At the sheet's laptop width about 100 characters fit a row.
const ROW_MAX = 95;
const { gains } = WHAT_YOU_GET;

test("the what-you-get sheet is one short column of one-line gains", () => {
  assert.ok(gains.length >= 7 && gains.length <= 10, `${gains.length} lines`);
  assert.equal(new Set(gains).size, gains.length);
  for (const g of gains) {
    assert.ok(g.length <= ROW_MAX, `${g.length} characters: ${g}`);
    assert.match(g, /^[A-Z].*\.$/, `one sentence: ${g}`);
    assert.doesNotMatch(g.slice(0, -1), /[.!?]\s/, `one sentence: ${g}`);
    // A gain is what the owner gets, not what we do, and not the name of a step or a deliverable.
    assert.doesNotMatch(g, /^We\b/, g);
    for (const a of SPRINT_ASSETS) assert.ok(!g.startsWith(a.name), `starts with a deliverable's name: ${g}`);
  }
  assert.ok(WHAT_YOU_GET.head.split(/\s+/).length <= 8, WHAT_YOU_GET.head);
});

test("the sheet keeps the page's rules", () => {
  const text = JSON.stringify([WHAT_YOU_GET.eyebrow, WHAT_YOU_GET.head, gains, WHAT_YOU_GET.fee]);
  assert.doesNotMatch(text, /[–—]/, "no em or en dashes");
  assert.doesNotMatch(text, /bottleneck|constraint|password|read-only|view-only|deposit|value equation|Hormozi|acquisition|\bfree\b/i);
  assert.doesNotMatch(text, /\b(revenue|invoice|verified|upfront|recurring|P&L|guarantee)/i, "the plain-word swaps");
  assert.doesNotMatch(text, /\d+\s*%|\$[1-9]/, "no savings figures or printed values");
  // 17 Dec 2026 (blind review, at Blake's word): the Day 7 yes or no was a step, not a gain, so it left the sheet.
  // Blake's words for it stay on the roadmap's Step 2.
  assert.doesNotMatch(text, /yes or no/i, "no steps on the sheet");
  assert.ok(SPRINT_TIMELINE.steps.some((s) => /a simple yes or no to each/.test(s.lead)), "Blake's Day 7 words, on the roadmap");
  // The price box's two added lines keep the same rules; the one figure is the FAQ's 30% fee on money you're owed.
  const box = WHAT_YOU_GET.compare + " " + WHAT_YOU_GET.terms;
  assert.doesNotMatch(box, /[–—]|\$\d|bottleneck|constraint|guarantee|upfront|invoice/i);
  assert.deepEqual(box.match(/\d+\s*%/g), ["30%"]);
  assert.match(text, /aim to turn it on by Day 30|aim to turn on by Day 30/, "Day 30 only as an aim");
  assert.equal(WHAT_YOU_GET.fee[0].value, "$0");
  assert.match(WHAT_YOU_GET.fee[1].value, /one month of proven savings/i);
});

test("every asset the roadmap hands over keeps its name and its unprinted value", () => {
  const names = SPRINT_ASSETS.map((a) => a.name);
  for (const step of SPRINT_TIMELINE.steps) {
    for (const got of step.gets) {
      // The roadmap may add a gloss after the name ("Work Map: systems, people, vendors"); the build proposal
      // and the months after the first are the roadmap's own lines.
      if (/^A build proposal|^Every month of savings/.test(got)) continue;
      assert.ok(names.some((n) => got.startsWith(n)), `"${got}" (${step.label}) isn't in SPRINT_ASSETS`);
    }
  }
  const total = SPRINT_ASSETS.reduce((sum, a) => sum + Number(a.value.replace(/[$,]/g, "")), 0);
  assert.equal(total, 54000, "the $54,000 total in Blake's copy");
});

test("the pictures beside the sheet show the roadmap's reports and books with no figures", () => {
  const P = WHAT_YOU_GET_PICTURES;
  // Every report drawn is one the roadmap hands over, by its name there (with or without "Your"/"The").
  const bare = (n) => n.replace(/^(Your|The) /, "");
  const assets = SPRINT_ASSETS.map((a) => bare(a.name));
  for (const r of P.reports) {
    assert.ok(assets.includes(r.name) || r.name === "Build proposal", `${r.name} isn't a roadmap report`);
  }
  assert.equal(new Set(P.reports.map((r) => r.icon)).size, P.reports.length, "each report draws its own picture");
  // Some costs are struck out and some stay: a fixed cost that won't drop isn't a saving.
  assert.ok(P.rows.some((r) => r.cut) && P.rows.some((r) => !r.cut));
  const text = JSON.stringify(P);
  assert.doesNotMatch(text, /\$|\d+\s*%|\d{2,}/, "no amounts or figures in the picture");
  assert.doesNotMatch(text, /[\u2013\u2014]|bottleneck|constraint|revenue|invoice|recurring|guarantee/i);
  assert.match(P.note, /not a forecast/);
  assert.match(P.total.fee, /our fee/i);
});
