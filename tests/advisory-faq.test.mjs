// The /what-we-do questions are the owner's objections, each with the answer that overcomes it
// (Blake, 17 Dec 2026). These checks keep them inside the site's copy rules.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ADVISORY_FAQ, ADVISORY_FAQ_HEAD, HOME_HERO, HOW_WE_DO_IT, SPRINT_FAQ, START_FAQ } from "../src/lib/offer-copy.ts";

test("the What We Do questions are a short set of objections, none repeated from the other pages", () => {
  assert.ok(ADVISORY_FAQ.length >= 9 && ADVISORY_FAQ.length <= 10);
  assert.ok(ADVISORY_FAQ_HEAD.length > 0);
  const qs = ADVISORY_FAQ.map((f) => f.q);
  // FaqList keys each item by its question.
  assert.equal(new Set(qs).size, qs.length);
  const elsewhere = new Set([...SPRINT_FAQ, ...START_FAQ].map((f) => f.q));
  for (const q of qs) assert.ok(!elsewhere.has(q), q);
  for (const { a } of ADVISORY_FAQ) assert.ok(a.split(/(?<=[.?!])\s+/).length <= 4, a);
});

test("the What We Do answers keep the copy rules", () => {
  const text = JSON.stringify([ADVISORY_FAQ_HEAD, ADVISORY_FAQ]);
  // No passwords or read-only promise: setting up a fix may mean signing in to a system (Blake, 16 Dec 2026).
  assert.doesNotMatch(text, /password|read-only|view-only/i);
  assert.doesNotMatch(text, /bottleneck|constraint|—|–/i);
  // No hours figure for the owner's time while the page's totals and "about an hour" disagree.
  assert.doesNotMatch(text, /\bhours? of your\b|\babout an hour\b|\b\d+ hours?\b/i);
  // The only experience claim is the home page's $50M line, word for word.
  assert.ok(ADVISORY_FAQ.some((f) => f.a.endsWith(HOME_HERO.subhead)));
  assert.equal(text.match(/\$50M/g).length, 1);
});

test("the page's Audit step says documents first, then just the systems involved, like the access answer", () => {
  const audit = HOW_WE_DO_IT.find((s) => s.title === "Audit");
  assert.doesNotMatch(JSON.stringify(HOW_WE_DO_IT), /password|read-only|view-only/i);
  assert.match(audit.body, /documents one person on your team sends/);
  assert.match(audit.body, /just the systems your approved ideas need/);
});
