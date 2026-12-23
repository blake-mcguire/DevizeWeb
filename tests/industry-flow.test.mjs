// Each trade page's "Follow one job" flow chart (Blake, 17 Dec 2026): every step carries what happens
// there, who does it, what it runs on and its automation potential, inside the industry pages' rules.
import assert from "node:assert/strict";
import { test } from "node:test";
import { INDUSTRIES } from "../src/lib/industries.ts";

const steps = INDUSTRIES.flatMap((i) => i.workflow.map((s) => ({ slug: i.slug, ...s })));

test("every step has a description, who, what it runs on and an automation potential", () => {
  assert.ok(steps.length > 0);
  for (const s of steps) {
    const at = `${s.slug}: ${s.step}`;
    assert.ok(s.does.length > 0 && s.does.length <= 160, `${at} does`);
    assert.ok(s.who.length > 0 && s.who.length <= 40, `${at} who`);
    assert.ok(s.tools.length >= 2 && s.tools.length <= 3, `${at} tools`);
    for (const t of s.tools) assert.ok(t.length > 0 && t.length <= 24, `${at} tool ${t}`);
    assert.equal(new Set(s.tools).size, s.tools.length, `${at} tools repeat`);
    assert.ok(["high", "medium", "low"].includes(s.potential), `${at} potential`);
  }
});

test("each step's new words keep the industry pages' rules", () => {
  // No invented numbers, no product names, no dashes.
  const brands = /quickbooks|xero|servicetitan|housecall|jobber|dentrix|eaglesoft|clio|mycase|shopify|amazon|excel|gmail|outlook|salesforce|hubspot|procore|lacerte|drake|ultratax|cch|avimark|ezyvet|epic|athena|applied epic|ams360|mcleod|samsara/i;
  for (const s of steps) {
    const text = [s.does, s.who, ...s.tools].join(" | ");
    assert.doesNotMatch(text, /\d/, `${s.slug}: ${s.step} has a number`);
    assert.doesNotMatch(text, brands, `${s.slug}: ${s.step} names a product`);
    assert.doesNotMatch(text, /[—–]|bottleneck|constraint/i, `${s.slug}: ${s.step}`);
  }
});

test("no trade's map is one flat level, so the chart shows where a person stays in the work", () => {
  for (const i of INDUSTRIES) {
    const levels = new Set(i.workflow.map((s) => s.potential));
    assert.ok(levels.size >= 2, i.slug);
  }
});
