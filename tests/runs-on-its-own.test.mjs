/**
 * The pure parts of the "runs on its own" animation on the Sprint page, and its copy.
 * Run with: npm test
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { SEQUENCE, splitLabel, stepSentence } from "../src/lib/runs-on-its-own.ts";
import { RUNS_ON_ITS_OWN, SPRINT_SYSTEMS } from "../src/lib/offer-copy.ts";

test("one loop starts grey, lights each branch in order, then holds the end frame before it starts over", () => {
  assert.deepEqual(SEQUENCE.map((s) => s.step), [0, 1, 2, 3, 4]);
  assert.ok(SEQUENCE.every((s) => s.hold > 0), "every step holds, so the loop never spins");
  assert.ok(SEQUENCE.at(-1).hold >= Math.max(...SEQUENCE.slice(0, -1).map((s) => s.hold)), "the end frame holds longest");
  const total = SEQUENCE.reduce((sum, s) => sum + s.hold, 0);
  assert.ok(total >= 12000 && total <= 18000, `one loop runs ${total} ms`);
});

test("screen readers get each step as one sentence", () => {
  assert.equal(stepSentence("Getting paid", ["Bill sent", "Paid"]), "Getting paid: Bill sent, Paid.");
  assert.equal(stepSentence("Running the business", ["Nothing typed."]), "Running the business: Nothing typed.");
});

test("branch labels break after the first word", () => {
  assert.deepEqual(splitLabel("Winning the work"), ["Winning", "the work"]);
  assert.deepEqual(splitLabel("Paid"), ["Paid", ""]);
});

test("one group of events per system card, in plain words with no em dashes", () => {
  assert.equal(RUNS_ON_ITS_OWN.events.length, SPRINT_SYSTEMS.systems.length);
  const words = [
    RUNS_ON_ITS_OWN.start,
    RUNS_ON_ITS_OWN.caption,
    RUNS_ON_ITS_OWN.srIntro,
    ...RUNS_ON_ITS_OWN.events.flat(),
  ].join(" ");
  assert.ok(!/—/.test(words), "no em dashes");
  assert.ok(!/bottleneck|constraint/i.test(words));
  // Blake, 16 Dec 2026: no "Example" or "Sample" tag on the drawing; the screen reader intro still says it is one.
  assert.equal("example" in RUNS_ON_ITS_OWN, false, "no Example tag");
  assert.match(RUNS_ON_ITS_OWN.srIntro, /^An example of/);
});
