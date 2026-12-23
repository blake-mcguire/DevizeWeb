/**
 * The Sprint, step by step: the copy and the plan behind the roadmap section on /ai-profit-sprint
 * (src/components/sprint-roadmap.tsx), kept apart from React so the tests can check it.
 *
 * Source: Blake's sprint timeline spec (16 Dec 2026, "sprint-timeline-spec.md", from his 12/11 Sprint
 * lifecycle). It replaced the four old steps (fit call, Day 1, Day 7 Savings Review, Day 14 Roadmap
 * Meeting), which are in git history. Blake asked for it as "a Project roadmap similar to a Jira
 * Board that when they highlight the steps involved in the process it show the animation".
 *
 * The words began as the spec's, with the plain-word swaps Blake asked for on the Sprint page
 * (16 Dec 2026, fifth-grade reading level), confirmed for this section the same day:
 * - "P&L" is "your books", or "your profit and loss report" where it's the thing you send us, so the
 *   swap never widens what we ask for.
 * - "upfront" is "up front", "verified" is "proven", "invoice" (and "invoicing") is "bill" (and "billing").
 * - "recurring costs" is "costs you pay again and again", the page's own words for it (see SPRINT_FAQ).
 * - The reports keep the names the page already gives them: "Savings Proof Report" (the spec's
 *   "Savings Verification Report"), "AI Scorecard" (the spec's "AI-Enabled Company Scorecard") and
 *   "AI Roadmap" (the spec's "Personalized AI Roadmap"; that name was the free quiz's until 17 Dec 2026, now the AI Readiness Assessment).
 *
 * Blake's process statement (16 Dec 2026, from the agent that wrote the process, "a more reliable
 * explanation for the process") reshaped Steps 1 to 3. Blake: the process should "illustrate or at
 * least directly tell the reader" that "we first map their business through Objects", that is
 * systems, people, vendors. So: Step 1 maps the business piece by piece; ideas come from documents,
 * not the owner's time (the profit and loss report, vendor bills, software subscriptions, any SOPs
 * or task lists, all sent by one named person such as the bookkeeper); Step 2 is a shortlist scored
 * on value and feasibility (Blake's word, 16 Dec 2026), each idea put as "we believe this, because of that", and
 * on Day 7 the owner gives a simple yes or no to each (Blake's own Step 2 copy, the same day); only then, in Step 3, do we talk to the person who
 * does each approved task (about 30 minutes each) and get access to just the systems involved, set
 * up with their admin, with exports as the fallback. Dropped ideas stay on the
 * roadmap with the reason. The savings baseline is agreed in the build proposal, before the build.
 * The subhead is his statement's close, in plain words. The animations tell one story: the pieces
 * on the map, the ideas found in the documents, the approved ones built, the dropped one listed.
 *
 * Reworked the same day so each step says plainly what it entails (Blake: "the copy isnt even clear to
 * me what each step entails in a very simple manner", and the section should clarify "what the process
 * would look like for the business, what is needed, assets produced from the process"). Each step has a
 * plain headline, what happens (who does what, in order), what we need from you with your time, and what
 * you get with your cost. "What you get" names the assets by their names in his offer copy (kept, with their
 * unprinted values, in SPRINT_ASSETS in offer-copy.ts; since 17 Dec 2026 the page's "What you get" section lists
 * the owner's gains instead), in the step that makes them. Step 2's "what happens" is Blake's own text,
 * with only its punctuation fixed. The rest is short enough to fit beside the animation in one view
 * (Blake: "Its janky if you have to scroll to see the explanation of the step"). DRAFT: for Blake.
 *
 * Proof rules (the spec's section 1): no dollar amounts, percentages or savings figures, least of
 * all in the animations, whose bars and tiles are shapes with no numbers. No promise of an amount or
 * a date. Nothing about plans or retainers after the Sprint.
 *
 * DRAFT: for Blake. TODO(Blake), from the spec's section 6, settle before this goes live:
 * 1. Time. Settled 17 Dec 2026 (blind review, at Blake's word: "make the other changes they suggested"): the
 *    page said "About 4 hours" here (the step times added up) and "about an hour" in SPRINT_NO_TIME and the FAQ,
 *    and now says about 4 hours everywhere. The step times are still estimates, not measured.
 * 2. Settled by Blake, 16 Dec 2026: the kickoff deposit stays out of the page copy ("it is fully
 *    refundable given compliance so we will just leave that for the terms"). So the spec's "$500
 *    deposit" lines are left out, and Step 1 costs "$0" with the page's own "No fee up front".
 * 3. Whether Step 3 or Step 5 should hint at what comes after the Sprint, without naming a plan.
 * 4. The offer's name ("AI Profit Sprint" or "Business Automation Sprint").
 * 5. Settled by Blake, 16 Dec 2026: "about two months" was "Not accurate", so the board no longer
 *    says how long the Sprint runs, and Step 5 reads "After launch", with no day. Its diamond sits
 *    in the board's last column, which has no day under it.
 * 6. Day 7 is now the "Shortlist Review" (the spec called it the "Cost Baseline Review"), since your
 *    process makes Day 7 a simple yes or no on each idea and sets the savings baseline in the build
 *    proposal. Confirm the name.
 */

export type StepScene =
  | { kind: "map"; center: string; groups: readonly { kind: "systems" | "people" | "vendors" | "work"; title: string; pieces: readonly string[] }[] }
  | {
      kind: "shortlist";
      head: string;
      value: string;
      feasibility: string;
      /** Each idea, where we found it, its two scores as bar lengths (shapes, never printed) and your call on Day 7. */
      ideas: readonly { idea: string; from: string; value: number; feasibility: number; call: "yes" | "no" }[];
      calls: { yes: string; no: string };
      decide: string;
    }
  | {
      kind: "scan";
      /** Your systems; only the ones the approved ideas touch are opened to us. */
      systems: readonly { name: string; involved: boolean }[];
      roadmapHead: string;
      items: readonly { text: string; first?: boolean; dropped?: boolean }[];
    }
  | { kind: "running"; cards: readonly { role: string; text: string; key?: boolean }[]; checks: readonly string[] }
  | { kind: "savings"; baseline: string; actual: string; saved: string; fee: string; you: string; after: string; note: string };

export type SprintStep = {
  /** The step's name on the board. */
  short: string;
  /** "Step 1" and its days, as the panel heads them. */
  label: string;
  days: string;
  /** Where its bar sits on the board, by day: a span, or one point for a check-in. */
  plan: { from: number; to: number } | { at: number };
  headline: string;
  /** What happens in the step, in order: who does what. */
  lead: string;
  /** What we need from you: what the business gives or does. */
  needs: readonly string[];
  /** The owner's time, all told. */
  time: string;
  /** What you get: the assets the step makes, by their names in SPRINT_ASSETS (offer-copy.ts). */
  gets: readonly string[];
  cost: { value: string; note: string };
  /** What its animation shows. Its labels carry no numbers (the spec's section 1). */
  scene: { title: string; show: StepScene };
};

export const SPRINT_TIMELINE = {
  eyebrow: "How it works",
  head: "Your AI Profit Sprint, step by step",
  // DRAFT: for Blake. The close of his process statement, in plain words (see the top of this file).
  subhead:
    "First we map your business: the systems you use, the people who run them and the vendors you pay. Then we find what to fix from your documents, not your time. You approve what we go after. Your team shows us how it works. We do everything else.",
  hint: "Hover or tap a step to see how it works.",
  board: { title: "AI Profit Sprint", view: "Roadmap", columns: { step: "Step", days: "Days", time: "Your time", cost: "Your cost" } },
  // TODO(Blake): item 1 at the top of this file, for the hours.
  totals: [
    { big: "About 4 hours", label: "of your time across the whole Sprint" },
    { big: "$0 up front", label: "If we don't save you money, you don't pay us." },
    { big: "1 month", label: "of proven savings is our fee. Every month after is yours." },
  ],
  steps: [
    {
      short: "Business map",
      label: "Step 1",
      days: "Day 1 to 2",
      plan: { from: 1, to: 2 },
      headline: "We map your business on one call",
      lead: "On the kickoff call, we map the systems you use, the people who run them, the vendors you pay and tasks like billing. Then one person, like your bookkeeper, sends us the documents we ask for.",
      needs: ["A 45-minute call with you", "Profit and loss report, vendor bills", "Subscriptions and task lists you have"],
      time: "~1 hour",
      gets: ["Work Map: systems, people, vendors"],
      // The deposit is left for the terms (item 2 at the top of this file).
      cost: { value: "$0", note: "No fee up front." },
      scene: {
        title: "Mapping your business, piece by piece",
        show: {
          kind: "map",
          center: "Your business",
          groups: [
            { kind: "systems", title: "Systems", pieces: ["Scheduling", "Accounting", "CRM"] },
            { kind: "people", title: "People", pieces: ["Owner", "Bookkeeper", "Office manager"] },
            { kind: "vendors", title: "Vendors", pieces: ["Software", "Answering service"] },
            { kind: "work", title: "Work", pieces: ["Dispatch", "Billing", "Quotes"] },
          ],
        },
      },
    },
    {
      short: "Shortlist",
      label: "Step 2",
      days: "Day 3 to 7",
      plan: { from: 3, to: 7 },
      headline: "We rank fixes, you say yes or no",
      // Blake's own words (16 Dec 2026), with only the punctuation fixed. Keep them as he wrote them.
      lead: "We go through your profit and loss report and vendor bills and turn line items into automation opportunities, each item scored on tangible value to the business as well as technical feasibility. We present the shortlist automations to you in order of highest alignment with the business goals, and you give a simple yes or no to each.",
      needs: ["A 30-minute call on Day 7", "Your yes or no on each fix"],
      time: "~30 minutes",
      gets: ["Profit Leak Check of your books", "Ranked List of AI Fixes (the shortlist)"],
      cost: { value: "$0", note: "Stop here, keep the list." },
      scene: {
        title: "Your documents become a scored shortlist",
        show: {
          kind: "shortlist",
          head: "Your shortlist",
          value: "Value",
          feasibility: "Feasibility",
          // Shapes only: each score is a bar's length, not a figure, and none is printed. Big wins, not
          // chores (Blake, 16 Dec 2026: "something impactful, this is still marketing"). The answering
          // service is easy to replace, but its fee is fixed by contract and won't go down, so it isn't a
          // saving: a no.
          ideas: [
            { idea: "Cut scheduling overtime", from: "from your books", value: 0.9, feasibility: 0.8, call: "yes" },
            { idea: "Collect late payments", from: "from your books", value: 0.8, feasibility: 0.85, call: "yes" },
            { idea: "Same-day quotes", from: "from your task lists", value: 0.6, feasibility: 0.5, call: "yes" },
            { idea: "Replace answering service", from: "from vendor bills", value: 0.15, feasibility: 0.85, call: "no" },
          ],
          calls: { yes: "Yes", no: "No" },
          decide: "You decide what we go after",
        },
      },
    },
    {
      short: "Roadmap",
      label: "Step 3",
      days: "Day 8 to 14",
      plan: { from: 8, to: 14 },
      headline: "We meet your team and plan the build",
      lead: "Only now do we talk to your team, the people who do each task you said yes to, and look inside just the systems those tasks use. On Day 14, you see the plan and decide if we build.",
      needs: ["About 30 minutes per person involved", "Your admin lets us into those systems", "A 45-minute call on Day 14"],
      time: "~1.5 hours",
      gets: ["Your AI Roadmap", "The Hidden Hours Report", "Your AI Scorecard", "A build proposal with today's costs"],
      cost: { value: "$0", note: "To approve the build." },
      scene: {
        title: "Just the systems involved, then your roadmap",
        show: {
          kind: "scan",
          systems: [
            { name: "Scheduling", involved: true },
            { name: "Accounting", involved: true },
            { name: "CRM", involved: false },
            { name: "Email", involved: false },
          ],
          roadmapHead: "Your roadmap",
          // The ideas from Step 2: the three yeses, ranked, and the no, kept with its reason.
          items: [
            { text: "Fix #1: overtime", first: true },
            { text: "Next: late payments" },
            { text: "Hidden hours: quotes" },
            { text: "Dropped: answering service", dropped: true },
          ],
        },
      },
    },
    {
      short: "Build",
      label: "Step 4",
      days: "Day 15 to 30",
      plan: { from: 15, to: 30 },
      headline: "We build, test and turn on your fix",
      lead: "We build the fix inside the tools your team already uses, test it on real work and turn it on. It runs in accounts you own, and on Day 30 we review it with you.",
      needs: ["About 15 minutes to give us access", "A 30-minute call on Day 30"],
      time: "~45 minutes",
      gets: ["A savings fix, built for you", "30 days of help after launch"],
      cost: { value: "$0", note: "To build, test and launch." },
      scene: {
        title: "Your automation running",
        show: {
          kind: "running",
          cards: [
            // Fix #1 from Step 3: the schedule that cuts overtime.
            { role: "Trigger", text: "New job comes in" },
            { role: "Automation", text: "Builds the schedule", key: true },
            { role: "Your system", text: "Schedule set, less overtime" },
          ],
          checks: ["Tested", "Approved by you", "Launched"],
        },
      },
    },
    {
      short: "Savings",
      label: "Step 5",
      days: "After launch",
      // No day (item 5 at the top of this file): the diamond only has to sit after the build, in the last
      // column, which has no day under it.
      plan: { at: 60 },
      headline: "We prove your savings before any bill",
      lead: "Once savings show up in what you spend, we compare it with what you spent before, which you approved in writing. Then we send you our Savings Proof Report to check.",
      needs: ["About 20 minutes to read the report"],
      time: "~20 minutes",
      gets: ["Savings Proof Report, line by line", "Every month of savings after the first"],
      cost: { value: "$0 if no savings", note: "Or one month of proven net savings." },
      scene: {
        title: "Before vs. after, you keep the difference",
        show: {
          kind: "savings",
          baseline: "Before",
          actual: "After",
          saved: "Saved",
          fee: "Fee",
          you: "You",
          after: "and every month after that.",
          note: "Illustration only, not a forecast.",
        },
      },
    },
  ] satisfies SprintStep[],
  // "What you never have to do" (no fee up front, no new software, a written baseline) left the page on 17 Dec 2026
  // (blind review, at Blake's word): the hero, the totals above and the guarantee already say all three, and the FAQ
  // says how the baseline works. Its text is in git history.
  // The fine print came off the page on 16 Dec 2026 (Blake: "this is something for a terms and conditions
  // section"). The terms page has no Sprint section yet, so here it is, word for word, for when it gets one:
  // "Time figures are estimates for the business owner, based on a typical Sprint. The person who does each
  // task you approve spends about 30 minutes with us on it. Timelines depend on your systems and approvals.
  // For one-time recoveries such as billing errors or refunds, our fee is 30% of the proven net amount
  // recovered. Any third-party software is shown to you and approved before anything is spent, and you pay
  // for it directly. We don't guarantee a savings amount. We guarantee that if we don't save you money, you
  // don't pay us."
} as const;

// ---------------------------------------------------------------------------------------------
// The board's day axis
// ---------------------------------------------------------------------------------------------

/**
 * The board's columns start on these days. Each column is the same width, so the short early steps
 * stay wide enough to see: the first week, the second, the rest of the first month, then after that.
 * The last column has no day under it, so the board makes no claim about how long that takes. The last
 * day only closes the column.
 */
export const AXIS_DAYS = [1, 8, 15, 31, 71] as const;

/** Where a day sits across the board, from 0 (the start of Day 1) to 1 (the end of the last column). */
export function dayAt(day: number): number {
  const cols = AXIS_DAYS.length - 1;
  const d = Math.min(Math.max(day, AXIS_DAYS[0]), AXIS_DAYS[cols]);
  let i = 0;
  while (i < cols - 1 && d >= AXIS_DAYS[i + 1]) i++;
  return (i + (d - AXIS_DAYS[i]) / (AXIS_DAYS[i + 1] - AXIS_DAYS[i])) / cols;
}

/** A step's place on the board: from its first day to the end of its last day, or one point. */
export function planOnBoard(plan: SprintStep["plan"]): { start: number; end: number } | { at: number } {
  return "at" in plan ? { at: dayAt(plan.at) } : { start: dayAt(plan.from), end: dayAt(plan.to + 1) };
}
