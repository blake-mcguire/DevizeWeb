// The blind review of the Sprint page (17 Dec 2026), and Blake's answers to it: "we could do an AI Readiness
// assesment rather than roadmap", then "Also make the other changes they suggested".
import assert from "node:assert/strict";
import test from "node:test";
import { PATHS, QUIZ, SPRINT_CTA, SPRINT_FAQ, SPRINT_NO_TIME, SPRINT_SYSTEMS, WHAT_WE_DO_LINKS, WHAT_YOU_GET } from "../src/lib/offer-copy.ts";
import { CTA } from "../src/lib/site.ts";
import { SPRINT_TIMELINE } from "../src/lib/sprint-timeline.ts";

test("the quiz is the AI Readiness Assessment, so it no longer shares a name with the Sprint's AI Roadmap", () => {
  const names = [QUIZ.cta, QUIZ.short, QUIZ.phone, PATHS.roadmap.title, ...WHAT_WE_DO_LINKS.map((l) => l.label), CTA.body];
  for (const n of names) assert.doesNotMatch(n, /roadmap/i, n);
  assert.equal(QUIZ.short, "Get your AI Readiness Assessment");
  assert.match(QUIZ.cta, /^Get your AI Readiness Assessment/);
  assert.equal(QUIZ.href, "/bottleneck", "links already out keep working");
  for (const { a } of SPRINT_FAQ) assert.doesNotMatch(a, /roadmap quiz/i, a);
});

test("the page gives one figure for the owner's time, the roadmap's total", () => {
  const total = SPRINT_TIMELINE.totals.find((t) => /hours?/i.test(t.big));
  assert.ok(total, "the roadmap totals name the hours");
  assert.match(total.big, /4 hours/);
  const said = [...SPRINT_NO_TIME.body, SPRINT_FAQ.find((f) => /my time/.test(f.q)).a].join(" ");
  assert.match(said, /about 4 hours/i);
  assert.doesNotMatch(said, /an hour/i);
});

test("the call button says how long the call is; the header's phone names fit on one line", () => {
  assert.match(SPRINT_CTA.button, /15-minute/);
  for (const name of [QUIZ.phone, SPRINT_CTA.phone]) assert.ok(name.length <= 13, name);
});

test("each of the four systems is one line, with one example fix", () => {
  for (const s of SPRINT_SYSTEMS.systems) {
    assert.ok(s.story.length <= 110, `${s.label}: ${s.story.length} characters`);
    assert.ok(s.fix && s.fix.split(/\s+/).length <= 5, s.fix);
  }
});

test("the price box carries the money terms the FAQ gives, and no figure beyond them", () => {
  assert.match(WHAT_YOU_GET.terms, /30%/);
  assert.match(WHAT_YOU_GET.terms, /new costs/);
  assert.match(WHAT_YOU_GET.terms, /pay that company yourself/);
  assert.doesNotMatch(WHAT_YOU_GET.terms + WHAT_YOU_GET.compare, /\$\d/);
  const faq = SPRINT_FAQ.map((f) => f.a).join(" ");
  assert.match(faq, /30%/);
  assert.match(faq, /minus any new costs/);
});
