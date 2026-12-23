/**
 * The Bottleneck Finder (src/lib/quiz.ts and src/lib/quiz-lead.ts): the constraint list,
 * the two branches, the cross-checks that catch the wrong branch, the "not quite" pick, the
 * confirmation line and the stored lead. Run with: npm test
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CATEGORIES,
  CONSTRAINTS,
  OUTCOMES,
  QUIZ_QUESTIONS,
  SUBS_BY_CATEGORY,
  TRADE_BY_HUB,
  bridge,
  confirmation,
  direction,
  question,
  questionsFor,
  quizSummary,
  scoreQuiz,
  tradeOptionsFor,
} from "../src/lib/quiz.ts";
import { HUB_INDUSTRIES } from "../src/lib/hubs/industries.ts";
import {
  CALL_SLOTS,
  LEAD_ID_RE,
  callTimeAlertText,
  leadAlertText,
  leadContact,
  quizLeadRecord,
  validAnswers,
  validCallSlot,
  validateQuizLead,
} from "../src/lib/quiz-lead.ts";

/** Answer index for an option label, so the tests read like the quiz. */
function pick(id, label) {
  const i = question(id).options.findIndex((o) => o.label === label);
  assert.ok(i >= 0, `no option "${label}" on ${id}`);
  return i;
}

function focus(id, sub) {
  return pick(id, CONSTRAINTS[sub].symptom);
}

const base = {
  trade: pick("trade", "HVAC"),
  team: pick("team", "5 to 10"),
  outcome: pick("outcome", OUTCOMES[0].label),
  capacity: pick("capacity", "About right, with a little room to spare"),
  revenue: pick("revenue", "$150k to $500k"),
};

/** A marketing-and-sales owner with nothing wrong yet, except what each test adds. */
const growth = {
  ...base,
  branch: 0,
  focusGrowth: focus("focusGrowth", "leadflow"),
  speed: pick("speed", "Within minutes, someone or something always answers"),
  leadSource: pick("leadSource", "Steady, predictable channels we track"),
  followUp: pick("followUp", "Until they answer, and it runs on its own"),
  closeRate: pick("closeRate", "7 or more"),
  pastCustomers: pick("pastCustomers", "They get reminders automatically"),
};

/** An operations owner with nothing wrong yet, except what each test adds. */
const ops = {
  ...base,
  branch: 1,
  focusOps: focus("focusOps", "admin"),
  ownerLoad: pick("ownerLoad", "Very little. I could take a week off without checking in"),
  hireReady: pick("hireReady", "Under a month"),
  schedule: pick("schedule", "Our software handles most of it"),
  retyping: pick("retyping", "Once, and it flows everywhere"),
  invoiceTime: pick("invoiceTime", "Paid on the spot or the same day"),
};

// ---- The constraint list -------------------------------------------------------------------

test("every constraint has its full course of attack, in the right category", () => {
  for (const [category, ids] of Object.entries(SUBS_BY_CATEGORY)) {
    assert.ok(CATEGORIES[category]);
    for (const id of ids) {
      const c = CONSTRAINTS[id];
      assert.equal(c.id, id);
      assert.equal(c.category, category);
      for (const field of ["symptom", "cost", "map", "build", "measure", "payoff"]) assert.ok(c[field].length > 10, `${id}.${field}`);
    }
  }
  assert.equal(Object.keys(CONSTRAINTS).length, SUBS_BY_CATEGORY.growth.length + SUBS_BY_CATEGORY.operations.length);
});

test("every point in every answer goes to a constraint that exists", () => {
  for (const q of QUIZ_QUESTIONS) {
    for (const o of q.options) for (const id of Object.keys(o.points ?? {})) assert.ok(CONSTRAINTS[id], `${q.id}: ${id}`);
  }
});

test("each branch's biggest-focus question lists that category's constraints, and only those", () => {
  assert.deepEqual(question("focusGrowth").options.map((o) => Object.keys(o.points)[0]), SUBS_BY_CATEGORY.growth);
  assert.deepEqual(question("focusOps").options.map((o) => Object.keys(o.points)[0]), SUBS_BY_CATEGORY.operations);
});

test("each branch only asks its own questions", () => {
  const g = questionsFor(growth).map((q) => q.id);
  const o = questionsFor(ops).map((q) => q.id);
  assert.ok(g.includes("speed") && !g.includes("ownerLoad"));
  assert.ok(o.includes("ownerLoad") && !o.includes("speed"));
  for (const shared of ["trade", "team", "outcome", "branch", "capacity", "revenue"]) {
    assert.ok(g.includes(shared) && o.includes(shared), shared);
  }
  assert.ok(questionsFor({}).every((q) => !q.branch));
});

test("each path is 12 questions", () => {
  assert.equal(questionsFor({ branch: 0 }).length, 12);
  assert.equal(questionsFor({ branch: 1 }).length, 12);
});

// ---- Diagnosis -------------------------------------------------------------------------------

test("calls and enquiries left until tomorrow make speed to lead the constraint", () => {
  const s = scoreQuiz({ ...growth, speed: pick("speed", "The next day, or sometimes never") });
  assert.equal(s.category, "growth");
  assert.equal(s.primary, "speed");
  assert.ok(s.reasons.includes("Some calls and enquiries wait until the next day, or never get a reply."));
  assert.equal(s.secondary, "leadflow"); // the owner's own pick is next in line
});

test("an owner the business can't run without gets owner dependency", () => {
  const s = scoreQuiz({ ...ops, ownerLoad: pick("ownerLoad", "Most of it. A week off isn't possible") });
  assert.equal(s.category, "operations");
  assert.equal(s.primary, "owner");
});

test("the owner's own pick counts, and the answers can overrule it", () => {
  assert.equal(scoreQuiz(ops).primary, "admin");
  const s = scoreQuiz({ ...ops, schedule: pick("schedule", "It changes constantly and everyone's chasing it") });
  assert.equal(s.primary, "scheduling"); // one strong answer (4) beats the owner's guess (3)
});

// ---- The cross-checks --------------------------------------------------------------------

test("asking for more leads with a packed schedule points to operations instead", () => {
  const s = scoreQuiz({ ...growth, capacity: pick("capacity", "Packed, and more work would mean more of my own hours") });
  assert.equal(s.chosen, "growth");
  assert.equal(s.category, "operations");
  assert.equal(s.primary, "owner");
  assert.deepEqual([s.mismatch.from, s.mismatch.to], ["growth", "operations"]);
  assert.equal(CONSTRAINTS[s.secondary].category, "growth");
});

test("asking for systems with gaps in the schedule points to marketing and sales instead", () => {
  const s = scoreQuiz({ ...ops, capacity: pick("capacity", "There are gaps, and we have room for more work") });
  assert.equal(s.category, "growth");
  assert.equal(s.primary, "leadflow");
  assert.equal(s.mismatch.to, "growth");
});

test("no mismatch when the cross-checks agree with the owner's branch", () => {
  assert.equal(scoreQuiz(growth).mismatch, null);
  assert.equal(scoreQuiz({ ...ops, capacity: pick("capacity", "Packed, and we couldn't deliver much more") }).mismatch, null);
});

// ---- Confirmation and "not quite" ---------------------------------------------------------

test("the confirmation ties the constraint to the owner's outcome", () => {
  const s = scoreQuiz({ ...growth, outcome: pick("outcome", OUTCOMES[1].label), focusGrowth: focus("focusGrowth", "followup"), followUp: pick("followUp", "We don't really follow up") });
  assert.equal(confirmation(s), "So it sounds like, if we could fix follow-up, you could step back from the day-to-day. Is that right?");
  assert.equal(bridge(s), "Fixing follow-up turns the leads and quotes you already have into booked work. That's how you step back from the day-to-day.");
});

test("a pick after 'not quite' wins, can cross categories, and clears the mismatch", () => {
  const answers = { ...growth, capacity: pick("capacity", "Packed, and more work would mean more of my own hours") };
  const s = scoreQuiz(answers, "closing");
  assert.equal(s.primary, "closing");
  assert.equal(s.category, "growth");
  assert.equal(s.picked, true);
  assert.equal(s.mismatch, null);
  // "Not quite" offers only what the answers point to.
  const c = scoreQuiz(answers).candidates;
  assert.ok(c.length >= 1 && c.length <= 3);
  for (const id of c) assert.ok(scoreQuiz(answers).pressure[id] > 0, id);
});

test("the direction screen plays back the outcome and the owner's own guess", () => {
  const d = direction({ ...ops, outcome: pick("outcome", OUTCOMES[2].label) });
  assert.equal(d.body[0], "You want to keep more of every dollar you bring in.");
  assert.match(d.body[1], /"we're buried in admin/);
});

test("businesses under 5 people or $50k a month aren't a fit", () => {
  assert.equal(scoreQuiz(growth).fit, true);
  assert.equal(scoreQuiz({ ...growth, team: pick("team", "1 to 4") }).fit, false);
  assert.equal(scoreQuiz({ ...growth, revenue: pick("revenue", "Under $50k") }).fit, false);
});

test("the summary names the goal, the category and the constraint", () => {
  const text = quizSummary(growth, scoreQuiz(growth));
  assert.match(text, /^Goal: Grow revenue without hiring more people\nConstraint: Marketing and sales, Lead flow/);
  for (const q of questionsFor(growth)) assert.ok(text.includes(q.question), q.id);
});

// ---- The contact step and the stored lead ---------------------------------------------------

const contact = { name: "Test Owner", email: "owner@example.com", tel: "(512) 867-5309", answers: growth };

test("a complete contact step passes, with the number in E.164", () => {
  const out = validateQuizLead(contact);
  assert.ok("lead" in out, JSON.stringify(out));
  assert.equal(out.lead.tel, "+15128675309");
});

test("the contact step names the field that's wrong", () => {
  assert.deepEqual(validateQuizLead({ ...contact, name: "" }), { error: "name" });
  assert.deepEqual(validateQuizLead({ ...contact, email: "not-an-email" }), { error: "email" });
  assert.deepEqual(validateQuizLead({ ...contact, tel: "12" }), { error: "tel" });
  assert.deepEqual(validateQuizLead({ ...contact, answers: { ...growth, closeRate: 99 } }), { error: "answers" });
  assert.deepEqual(validateQuizLead({ ...contact, answers: { ...growth, capacity: 4 } }), { error: "answers" });
});

test("answers need the fork and every question on that branch, and nothing from the other", () => {
  const { branch, ...noBranch } = growth;
  assert.equal(branch, 0);
  assert.equal(validAnswers(noBranch), null);
  const { closeRate, ...missing } = growth;
  assert.ok(closeRate >= 0);
  assert.equal(validAnswers(missing), null);
  assert.ok(validAnswers(ops));
});

test("the stored record re-scores on the server and keeps the pick and the answers as words", () => {
  const out = validateQuizLead({ ...contact, pick: "retention" });
  const record = quizLeadRecord(out.lead, new Date("2026-11-30T12:00:00Z"), "test");
  assert.equal(record.result.constraint, "Repeat customers");
  assert.equal(record.result.category, "Marketing and sales");
  assert.equal(record.result.confirmed, false);
  assert.equal(record.result.outcome, OUTCOMES[0].label);
  assert.equal(record.answers.closeRate, "7 or more");
  assert.ok(!("ownerLoad" in record.answers));
  assert.match(record.consent, /may call or text you about your result/);
});

test("on a tie, the owner's own pick wins", () => {
  const s = scoreQuiz({ ...growth, followUp: pick("followUp", "One or two tries, then we move on") });
  assert.equal(s.pressure.leadflow, s.pressure.followup);
  assert.equal(s.primary, "leadflow");
});

test("an unknown pick is ignored", () => {
  const out = validateQuizLead({ ...contact, pick: "toString" });
  assert.equal(out.lead.pick, undefined);
});

// ---- The booking fallback ------------------------------------------------------------------

test("only the offered call windows are accepted", () => {
  for (const slot of CALL_SLOTS) assert.equal(validCallSlot(slot), true);
  assert.equal(validCallSlot("Tuesday at 3"), false);
  assert.equal(validCallSlot(undefined), false);
});

test("a lead id is the stored file's name, and nothing else", () => {
  assert.ok(LEAD_ID_RE.test("20261130T182551Z-8c7fcad1298772f3"));
  assert.ok(!LEAD_ID_RE.test("../quiz-leads/20261130T182551Z-8c7fcad1298772f3"));
  assert.ok(!LEAD_ID_RE.test("20261130T182551Z-8c7fcad1298772f3.json"));
});

// ---- The texts to Blake --------------------------------------------------------------------

const ID = "20261130T182551Z-8c7fcad1298772f3";

test("the lead text puts the number first and says what the quiz found", () => {
  const out = validateQuizLead({ ...contact, company: "Acme Air", answers: { ...ops, ownerLoad: pick("ownerLoad", "Most of it. A week off isn't possible") } });
  const text = leadAlertText(quizLeadRecord(out.lead, new Date(), "test"), ID, true);
  const lines = text.split("\n");
  assert.equal(lines[0], "New quiz lead: Test Owner, Acme Air");
  assert.equal(lines[1], "+15128675309 · owner@example.com");
  assert.equal(lines[2], "Constraint: Owner dependency (Operations and systems)");
  assert.ok(lines.includes("Fit: HVAC, 5 to 10 people, $150k to $500k a month"));
  assert.ok(lines.includes("They agreed with the diagnosis."));
  assert.equal(lines.at(-1), `quiz-leads/${ID}.json`);
});

test("the lead text flags a small business, a pick, a mismatch and a lead the store lost", () => {
  const answers = { ...growth, team: pick("team", "1 to 4"), capacity: pick("capacity", "Packed, and more work would mean more of my own hours") };
  const mismatched = leadAlertText(quizLeadRecord(validateQuizLead({ ...contact, answers }).lead, new Date(), "test"), ID, false);
  assert.match(mismatched, /^Under our usual size: HVAC, 1 to 4 people/m);
  assert.match(mismatched, /^Heads up: they chose Marketing and sales\. Their schedule is packed/m);
  assert.match(mismatched, /NOT SAVED/);
  const picked = leadAlertText(quizLeadRecord(validateQuizLead({ ...contact, answers, pick: "closing" }).lead, new Date(), "test"), ID, true);
  assert.match(picked, /They picked this themselves after "not quite"\./);
  assert.doesNotMatch(picked, /Heads up/);
});

test("the call-time text says who to call and when, and where the invite goes", () => {
  const record = quizLeadRecord(validateQuizLead(contact).lead, new Date(), "test");
  const lead = leadContact(JSON.parse(JSON.stringify(record)));
  assert.deepEqual(lead, { name: "Test Owner", tel: "+15128675309", email: "owner@example.com", constraint: "Lead flow" });
  assert.equal(
    callTimeAlertText("As soon as possible today", ID, lead),
    "Call Test Owner: as soon as possible today\n+15128675309\nConstraint: Lead flow\nSet a time for the 15-minute fit call, then send the invite to owner@example.com.",
  );
  assert.match(callTimeAlertText("Later this week", ID, null), /^A quiz lead wants a call later this week\.\nquiz-leads\/20261130T182551Z/);
  assert.equal(leadContact({ name: "x" }), null);
  assert.equal(leadContact(null), null);
});

// ---- The industry hubs' links (/bottleneck?industry=<hub>) -----------------------------------

test("every industry hub maps to options on the first question, and the catch-all stays last", () => {
  const labels = question("trade").options.map((o) => o.label);
  assert.equal(labels.at(-1), "Another service business");
  assert.equal(new Set(labels).size, labels.length);
  assert.deepEqual(Object.keys(TRADE_BY_HUB).sort(), HUB_INDUSTRIES.map((i) => i.slug).sort());
  for (const [hub, want] of Object.entries(TRADE_BY_HUB)) {
    const found = tradeOptionsFor(hub);
    assert.ok(found, hub);
    assert.deepEqual(found.map((i) => labels[i]), want, hub);
  }
  assert.equal(tradeOptionsFor("accounting-firms").length, 1, "one option: answered for them");
  assert.equal(tradeOptionsFor("healthcare-practices").length, 4, "several: the list narrows");
  assert.equal(tradeOptionsFor("made-up"), null);
  assert.equal(tradeOptionsFor(null), null);
});

test("a lead from a hub keeps its kind of business as words", () => {
  const answers = { ...growth, trade: tradeOptionsFor("accounting-firms")[0] };
  const out = validateQuizLead({ ...contact, answers });
  const record = quizLeadRecord(out.lead, new Date("2026-12-14T12:00:00Z"), "test");
  assert.equal(record.answers.trade, "Accounting firm");
  assert.match(leadAlertText(record), /Accounting firm/);
});
