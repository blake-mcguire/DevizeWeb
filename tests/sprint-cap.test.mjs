import assert from "node:assert/strict";
import test from "node:test";

import { FINAL_CTA, SPRINT_CAP, SPRINT_CTA, SPRINT_LIMITED, SPRINT_PROOF } from "../src/lib/offer-copy.ts";

// 17 Dec 2026 (Blake): "Also lets up the available monthly seats to 5." The cap is a promise about capacity,
// so every line that names it says the same number.
test("every line that names the monthly cap says SPRINT_CAP, which is 5", () => {
  assert.equal(SPRINT_CAP, 5);
  const lines = [SPRINT_LIMITED.head, SPRINT_LIMITED.body, SPRINT_CTA.under, FINAL_CTA.under];
  for (const line of lines) {
    assert.match(line, /\b5\b/, line);
    assert.doesNotMatch(line, /\b3\b|three/i, line);
  }
});

// Blake's own cap line (17 Dec 2026) sits beside one large SPRINT_CAP, so it names no number of its own.
// 17 Dec 2026 (blind review, at Blake's word): "Monthly" came off, since "Monthly ... a month" read as a typo.
test("the cap line is Blake's, less the doubled month, and leaves the number to the big 5 beside it", () => {
  assert.equal(SPRINT_PROOF.cap, "Sprint slots a month, so that your business gets the proper attention it deserves.");
  assert.equal(SPRINT_PROOF.cap.match(/month/gi)?.length, 1);
  assert.doesNotMatch(SPRINT_PROOF.cap, /\d/);
});
