/**
 * The Bottleneck Finder (Blake, 30 Nov 2026). A branching diagnosis, run like a good sales
 * conversation:
 *
 *   1. The basics: kind of business and team size.
 *   2. The outcome: what the owner wants the business to look like in a year.
 *   3. The fork: is the constraint getting and winning work (marketing and sales), or
 *      delivering it without the owner (operations and systems)?
 *   4. The biggest focus: which symptom in that category costs the most.
 *   5. Five diagnostic questions for that category, plus one cross-check that catches an
 *      owner who picked the wrong category (capacity full but asking for more leads, or idle
 *      capacity but asking for more systems). Each path is 12 questions: branching quizzes
 *      convert best short (Interact's benchmark for branching logic is about 7).
 *   6. The confirmation: "So it sounds like, if we could fix X, you could Y. Is that right?"
 *      If not, the owner picks the constraint from the top candidates.
 *   7. Contact, then the pitch: the constraint, its cost, the course of attack (what we'd
 *      map, what we'd automate, what we'd measure), how fixing it gets them to their outcome,
 *      and the next constraint in line.
 *
 * The constraint list is our own synthesis of how service businesses get stuck: the split
 * between not enough demand and not enough capacity to deliver it, owner dependency, and
 * the problems contractors report most (labor, scheduling, inconsistent lead flow,
 * retention). It is stated in Devize's voice; no thinker is credited on the page.
 *
 * Plain data and pure functions: the page scores in the browser, /api/quiz-lead re-scores
 * on the server, and tests/quiz.test.mjs checks both. DRAFT: for Blake to confirm, every
 * question, weight and line of copy.
 */

export type Category = "growth" | "operations";

export const CATEGORIES: Record<Category, { name: string; short: string; fork: string }> = {
  growth: {
    name: "Marketing and sales",
    short: "getting and winning the work",
    fork: "We need more of the right work, or we lose too much of what comes in.",
  },
  operations: {
    name: "Operations and systems",
    short: "delivering the work without you in the middle of it",
    fork: "We have the work, but delivering it depends on me or stretches the team thin.",
  },
};

export type SubId =
  | "leadflow"
  | "speed"
  | "followup"
  | "closing"
  | "offer"
  | "reputation"
  | "retention"
  | "owner"
  | "process"
  | "scheduling"
  | "hiring"
  | "admin"
  | "cash"
  | "visibility"
  | "communication";

export type Constraint = {
  id: SubId;
  category: Category;
  name: string;
  /** How the owner would say it, on the "biggest focus" question. */
  symptom: string;
  /** What it costs if nothing changes. Our reasoning, not a measurement. */
  cost: string;
  /**
   * The course of attack, in three parts: what we'd map, what we'd automate (build) and what
   * we'd measure. Never advice on how to run the business: we know workflows and automation,
   * and the owner knows their business (Blake, 30 Nov 2026).
   */
  map: string;
  build: string;
  measure: string;
  /** Finishes "Fixing <name> …", and leads into the owner's outcome. */
  payoff: string;
};

/**
 * Bold pass 30 Nov 2026 (DRAFT, for Blake): every `cost`, `build`, `measure` and `payoff` below is
 * rewritten. `cost` is now a moment from the owner's week, `build` says what runs without anyone
 * remembering, `measure` names the before-and-after number, and `payoff` says what the owner gets.
 * `name`, `symptom` (an answer label) and `map` are unchanged. No numbers, no advice on pricing,
 * selling or managing: the AI disclosure ("says it's an AI") and "opted in" stay where they were.
 */
export const CONSTRAINTS: Record<SubId, Constraint> = {
  // ---- Marketing and sales: getting and winning the work --------------------------------
  leadflow: {
    id: "leadflow",
    category: "growth",
    name: "Lead flow",
    symptom: "Not enough of the right leads coming in",
    cost: "You're paying a full team to wait for the phone. Every slow week is a surprise, and every busy one is luck.",
    map: "Where every call and form comes from, and which ones turn into booked jobs, so each channel's cost per booked job is on one page.",
    build: "Every call and form tracked to where it came from, so you can see which channels book jobs and which just cost money. Then the work that gets you found, your Google listing, reviews and ads, pointed at the jobs you want most.",
    measure: "Booked jobs a week, and what each one cost you, by channel.",
    payoff: "keeps the schedule full of the jobs you want, not just whatever calls",
  },
  speed: {
    id: "speed",
    category: "growth",
    name: "Speed to lead",
    symptom: "Calls and enquiries slip through before we reply",
    // Copy pass 30 Nov 2026 (DRAFT, for Blake): "a competitor", not "someone else".
    // Bold pass 30 Nov 2026 (DRAFT, for Blake): the unsourced "many people contact more than one
    // business" came out; the moment itself (the next name on the list) carries it now.
    cost: "The person you didn't answer didn't wait. They called the next name on the list, and that business got the job.",
    map: "Every call and enquiry from the first ring or click to the first reply, including after hours and while everyone's out on a job.",
    build: "An AI receptionist that picks up overflow and after-hours calls and says it's an AI, plus instant replies to web forms and texts that ask the right questions and book the visit.",
    measure: "Missed calls a week, and minutes from first ring to first reply.",
    payoff: "gets you to the customer before your competitor does",
  },
  followup: {
    id: "followup",
    category: "growth",
    name: "Follow-up",
    symptom: "Leads and quotes go cold because nobody follows up",
    cost: "You paid for the lead. You drove out and wrote the quote. Then nobody called back, and the job went to whoever did.",
    map: "What happens to each lead and open quote after the first contact: who follows up, when, and where it stops.",
    build: "Every lead and open quote followed up on schedule until there's a yes or a no. Nobody has to remember to do it.",
    measure: "How many leads and quotes reach a yes or a no, and how many jobs follow-up wins.",
    payoff: "turns the leads and quotes you already have into booked work",
  },
  closing: {
    id: "closing",
    category: "growth",
    name: "Closing quotes",
    symptom: "Quotes go out but don't turn into jobs",
    cost: "Every quote that doesn't close cost you a drive, a visit and an evening at the kitchen table, and paid you nothing.",
    map: "Every quote from the visit to a yes or no: how long it takes to write, how long it waits, and when it's followed up.",
    build: "Quotes drafted the same day from the visit's notes and photos, in your format, for you to check and send, then followed up on schedule until there's an answer.",
    measure: "Close rate, and days from the visit to a quote in the customer's hands.",
    payoff: "turns more of your visits into paid work instead of free estimates",
  },
  offer: {
    id: "offer",
    category: "growth",
    name: "Offer and pricing",
    symptom: "We lose too many jobs on price",
    cost: "When price decides the job, you either walk away from it or do it for less. Either way, you work more for the same money, and every other problem gets worse.",
    map: "Every quote from the visit to a yes or no, with the reason each lost job was lost, so price can be told apart from speed or follow-up.",
    build: "Same-day quotes built from your own price book, showing the options you already sell, and the reason for every lost job recorded, so you can see whether it was really price.",
    measure: "Close rate, average ticket, and the real reason each lost job was lost.",
    payoff: "wins more jobs without cutting your price",
  },
  reputation: {
    id: "reputation",
    category: "growth",
    name: "Reviews and referrals",
    symptom: "Not enough reviews or referrals",
    cost: "Before anyone calls, they read your reviews. A thin or stale profile sends them to the business down the street that looks busier, even if you do better work.",
    map: "When and how customers are asked for a review or a referral today, and how many of them ever are.",
    build: "A review request after every job, replies drafted for you to approve, and a referral ask built into your follow-up, so happy customers actually say so.",
    measure: "New reviews each month, and jobs that came from a referral.",
    payoff: "turns the good work you already do into the reason people pick you",
  },
  retention: {
    id: "retention",
    category: "growth",
    name: "Repeat customers",
    symptom: "Customers use us once and we never hear from them again",
    cost: "They hired you once. Then they never heard from you, so the next job went to whoever reached out first, and you're paying to replace a customer you already had.",
    map: "What a customer hears from you after the job, and how many come back, by service.",
    build: "Reminders, maintenance offers and check-ins that go out on their own, on time, to every customer who opted in.",
    measure: "How many customers come back, and the revenue they bring.",
    payoff: "turns more of your finished jobs into the next one",
  },

  // ---- Operations and systems: delivering without the owner in the middle -------------
  owner: {
    id: "owner",
    category: "operations",
    name: "Owner dependency",
    symptom: "Too much runs through me",
    // Copy pass 30 Nov 2026 (DRAFT, for Blake): ends on the owner's agency, the site's second reason.
    cost: "Every question, approval and decision waits for you. A week off means a week of texts. You're not running the business. It's running you.",
    map: "Every decision and question that reaches you in a week, who asked, and how long the work waited for your answer.",
    build: "Approvals that follow your rules happen without you. Your team's everyday questions get answered from your own playbook. Only the real exceptions reach your phone.",
    measure: "Decisions waiting on you each week, and the hours you spend in the day-to-day.",
    payoff: "takes you out of the middle of every decision",
  },
  process: {
    id: "process",
    category: "operations",
    name: "Undocumented processes",
    symptom: "How we do things lives in people's heads",
    cost: "The job gets done right when the right person is on it. Every new hire learns by shadowing someone who should be working, and when someone good leaves, the know-how walks out with them.",
    map: "How your core jobs are actually done, step by step, by the people who do them, and where they go wrong.",
    build: "How your best people do the job, turned into checklists and an AI assistant your team can ask on the job. The right way becomes the easy way.",
    measure: "Callbacks and rework, and weeks until a new hire works on their own.",
    payoff: "gets the job done your way, whether or not you're there",
  },
  scheduling: {
    id: "scheduling",
    category: "operations",
    name: "Scheduling and dispatch",
    symptom: "The schedule is constant chaos",
    cost: "Crews drive past each other. A cancellation leaves a hole nobody fills. Someone spends all day on the phone moving jobs around, and some days that someone is you.",
    map: "How a job gets onto the schedule and every change after that: who moves it, how often, and the drive time it adds.",
    build: "Jobs booked into the right slot by type and area, every change sent to the crew and the customer on its own, and cancellations refilled from a waitlist.",
    measure: "Jobs per person per day, and drive time between them.",
    payoff: "fits more paid work into the same week, with the same team",
  },
  hiring: {
    id: "hiring",
    category: "operations",
    name: "Hiring and training",
    symptom: "We can't find or train good people fast enough",
    cost: "Your growth stops at the size of your team. Every job you turn away goes to a competitor, and every new hire takes months to pull their weight.",
    map: "The tasks a new hire can't do yet, how long each one takes to learn, and whose time the training uses.",
    build: "AI job aids that put your senior people's know-how in a newer hire's pocket, and recruiting follow-up that runs on its own.",
    measure: "Days to hire, and weeks until a new hire works on their own.",
    payoff: "lets the people you can hire do work that used to take years to learn",
  },
  admin: {
    id: "admin",
    category: "operations",
    name: "Admin and data entry",
    symptom: "We're buried in admin and typing the same thing twice",
    cost: "You're paying skilled people to copy and paste. The same details get typed again and again, and every copy is another chance to get it wrong.",
    map: "Every place a job's details get typed, by whom, and how many minutes each copy takes.",
    build: "Your tools connected, so a job's details flow from the first call to the schedule to the invoice, typed once.",
    measure: "Hours a week on admin, by role, before and after.",
    payoff: "gives your team back the hours they spend typing, for work that pays",
  },
  cash: {
    id: "cash",
    category: "operations",
    name: "Invoicing and cash flow",
    symptom: "We're slow to invoice and slower to get paid",
    cost: "You did the work and paid for the parts. Now your money sits in unbilled jobs and overdue invoices, and you're the one chasing it.",
    map: "Each job from finished to invoiced to paid: who does each step, and how long it waits in between.",
    build: "Every finished job becomes an invoice with a payment link the same day. Overdue ones get reminders without anyone picking up the phone.",
    measure: "Days from job done to money in the bank, and the overdue total.",
    payoff: "gets you paid for work you've already done, without the chasing",
  },
  visibility: {
    id: "visibility",
    category: "operations",
    name: "Visibility on the numbers",
    symptom: "I don't know my numbers until it's too late",
    cost: "You find out about a bad month after it's over. By then it's cost you, and you still can't tell which part of the business caused it.",
    map: "Where your numbers live today, who pulls them together, and how many days late they arrive.",
    build: "A weekly scorecard pulled from your own systems and sent to your phone every Monday. Nobody spends Friday afternoon building it.",
    measure: "Whether last week's numbers are on your phone by Monday morning.",
    payoff: "shows you a problem the week it starts, not the month after",
  },
  communication: {
    id: "communication",
    category: "operations",
    name: "Customer updates",
    symptom: "Customers keep calling to ask what's happening",
    cost: "Every \"when will you be here?\" call pulls someone off real work, and the customer left wondering is the one who complains.",
    map: "Every call a customer makes to ask what's happening, at which stage of the job, and who stops work to answer it.",
    build: "Confirmations, on-the-way texts and job updates that go out on their own. Customers know what's happening before they think to call.",
    measure: "Status calls coming in each week, before and after.",
    payoff: "clears the phones so your people can do the work customers pay for",
  },
};

export const SUBS_BY_CATEGORY: Record<Category, SubId[]> = {
  growth: ["leadflow", "speed", "followup", "closing", "offer", "reputation", "retention"],
  operations: ["owner", "process", "scheduling", "hiring", "admin", "cash", "visibility", "communication"],
};

// ---------------------------------------------------------------------------
// The outcome the owner wants (what a sales call would call the destination).
// ---------------------------------------------------------------------------

export type Outcome = { label: string; phrase: string };

export const OUTCOMES: Outcome[] = [
  { label: "Grow revenue without hiring more people", phrase: "grow without adding headcount" },
  { label: "Get my time back, so the business runs without me day to day", phrase: "step back from the day-to-day" },
  { label: "Keep more profit from the work we already do", phrase: "keep more of every dollar you bring in" },
  { label: "Build something worth more, that I could sell one day", phrase: "build a business that's worth more and runs without you" },
  { label: "Stop things falling through the cracks", phrase: "run a business where nothing falls through the cracks" },
];

// ---------------------------------------------------------------------------
// The questions
// ---------------------------------------------------------------------------

export type QuizOption = {
  label: string;
  points?: Partial<Record<SubId, number>>;
  /** Shown under "Why this came up" when this constraint wins. */
  reason?: string;
};

export type QuizQuestion = {
  id: string;
  question: string;
  hint?: string;
  /** Asked only on this branch. */
  branch?: Category;
  options: QuizOption[];
};

/** The "biggest focus" question for one category: its symptoms, in the owner's words. */
function focusQuestion(category: Category): QuizQuestion {
  return {
    id: category === "growth" ? "focusGrowth" : "focusOps",
    branch: category,
    question: "Which of these is costing you the most right now?",
    hint: "Pick the one that hurts most. We'll check it in the next few questions.",
    options: SUBS_BY_CATEGORY[category].map((id) => ({
      label: CONSTRAINTS[id].symptom,
      // 3, not 4: one strong answer (4) overrules the owner's guess, and a tie goes to it.
      points: { [id]: 3 },
      reason: `You said: "${CONSTRAINTS[id].symptom}".`,
    })),
  };
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "trade",
    // 14 Dec 2026 (Blake): the industry hubs' industries joined the trades, so the question
    // asks about any business, not only service businesses. 15 Dec 2026 (Blake: the
    // white-collar professions are "higher impact than any of the home service business"):
    // grouped professional services, healthcare, logistics, construction and the
    // trades, the rest. 17 Dec 2026 (Blake: "remove ecommerce companies, I would like to keep a service based focus"): the
    // ecommerce option came off; a lead that already gave it keeps its words. 17 Dec 2026 (Blake: "remove Saas, They tend to be relatively advanced"):
    // the SaaS option came off the same way. Leads store the label, not
    // the position, so the order can change. TRADE_BY_HUB below maps each hub to its options.
    // 17 Dec 2026 (Blake, "Yes, put it back", after asking to "keep a service based focus"): the question and the
    // catch-all say "service business" again, as on the live site.
    question: "What kind of service business do you run?",
    options: [
      { label: "Accounting firm" },
      { label: "Tax firm" },
      { label: "Audit firm" },
      { label: "Law firm" },
      { label: "Insurance agency" },
      { label: "Dental practice" },
      { label: "Medical or walk-in clinic" },
      { label: "Veterinary clinic" },
      { label: "Another healthcare practice" },
      { label: "Logistics company" },
      { label: "Construction company" },
      { label: "HVAC" },
      { label: "Plumbing" },
      { label: "Electrical or another trade" },
      { label: "Coaching business" },
      { label: "Info product business" },
      { label: "Another service business" },
    ],
  },
  {
    id: "team",
    question: "How many people work in the business, including you?",
    options: [{ label: "1 to 4" }, { label: "5 to 10" }, { label: "11 to 25" }, { label: "26 or more" }],
  },
  {
    id: "outcome",
    question: "Picture the business a year from now. What matters most to you?",
    options: OUTCOMES.map((o) => ({ label: o.label })),
  },
  {
    id: "branch",
    question: "Which sounds more like your business right now?",
    options: [{ label: CATEGORIES.growth.fork }, { label: CATEGORIES.operations.fork }],
  },
  focusQuestion("growth"),
  focusQuestion("operations"),

  // ---- Marketing and sales (5 questions; trimmed 30 Nov 2026 to keep each path at 12) ----
  {
    id: "speed",
    branch: "growth",
    question: "When someone calls or sends an enquiry while everyone's busy, how fast do they hear back?",
    options: [
      { label: "Within minutes, someone or something always answers" },
      { label: "Within the hour", points: { speed: 1 } },
      { label: "The same day", points: { speed: 2 }, reason: "Calls and enquiries wait hours for a reply." },
      { label: "The next day, or sometimes never", points: { speed: 4 }, reason: "Some calls and enquiries wait until the next day, or never get a reply." },
    ],
  },
  {
    id: "leadSource",
    branch: "growth",
    question: "Where do most new customers come from?",
    options: [
      { label: "Steady, predictable channels we track" },
      { label: "One channel we lean on heavily", points: { leadflow: 2 }, reason: "Most of your work comes from one channel." },
      { label: "A few channels, none of them predictable", points: { leadflow: 3 }, reason: "Lead flow comes from a few channels, none of them predictable." },
      { label: "Almost all word of mouth", points: { leadflow: 3, reputation: 2 }, reason: "Almost all your work comes from word of mouth." },
    ],
  },
  {
    id: "followUp",
    branch: "growth",
    question: "How long do you keep following up with a lead or an open quote before you write it off?",
    options: [
      { label: "We don't really follow up", points: { followup: 4 }, reason: "Leads and open quotes mostly don't get followed up." },
      { label: "One or two tries, then we move on", points: { followup: 3 }, reason: "Leads get one or two tries before they're written off." },
      { label: "About a week", points: { followup: 1 } },
      { label: "Until they answer, and it runs on its own" },
    ],
  },
  {
    id: "closeRate",
    branch: "growth",
    question: "Out of every 10 quotes you send, how many turn into jobs?",
    options: [
      { label: "7 or more" },
      { label: "4 to 6", points: { closing: 1 } },
      { label: "3 or fewer, and we mostly lose on price", points: { offer: 4, closing: 1 }, reason: "Fewer than a third of your quotes close, mostly lost on price." },
      { label: "3 or fewer, for other reasons", points: { closing: 4 }, reason: "Fewer than a third of your quotes turn into jobs." },
      { label: "I don't know", points: { closing: 2 }, reason: "You don't know how many of your quotes close." },
    ],
  },
  {
    id: "pastCustomers",
    branch: "growth",
    question: "When did a customer from last year last hear from you?",
    hint: "A reminder, a check-in, a maintenance offer, anything.",
    options: [
      { label: "They get reminders automatically" },
      { label: "Now and then, when we have time", points: { retention: 1 } },
      { label: "Only if they call us", points: { retention: 3 }, reason: "Past customers only hear from you if they call first." },
    ],
  },

  // ---- Operations and systems (5 questions) ----------------------------------------------
  {
    id: "ownerLoad",
    branch: "operations",
    question: "How much of the day-to-day still needs you?",
    options: [
      { label: "Very little. I could take a week off without checking in" },
      { label: "A fair bit. I check in even when I'm away", points: { owner: 2 }, reason: "You check in even when you're away." },
      { label: "Most of it. A week off isn't possible", points: { owner: 4 }, reason: "Most of the day-to-day needs you, and a week off isn't possible." },
    ],
  },
  {
    id: "hireReady",
    branch: "operations",
    question: "If you hired someone next week, how long until they could work without you?",
    options: [
      { label: "Under a month" },
      { label: "One to three months", points: { hiring: 1, process: 1 } },
      { label: "Longer, because how we work lives in people's heads", points: { process: 4, hiring: 1 }, reason: "How the work is done lives in people's heads, so new hires take months." },
      { label: "We can't find people to hire", points: { hiring: 4 }, reason: "You can't find people to hire." },
    ],
  },
  {
    id: "schedule",
    branch: "operations",
    question: "How does the schedule get built and kept up to date?",
    options: [
      { label: "Our software handles most of it" },
      { label: "One person juggles it all day", points: { scheduling: 2 }, reason: "One person juggles the schedule all day." },
      { label: "I do it myself", points: { scheduling: 2, owner: 2 }, reason: "You build the schedule yourself." },
      { label: "It changes constantly and everyone's chasing it", points: { scheduling: 4 }, reason: "The schedule changes constantly and everyone chases it." },
    ],
  },
  {
    id: "retyping",
    branch: "operations",
    question: "How many places does the same job detail get typed into?",
    hint: "Phone notes, the schedule, the job software, the invoice, a spreadsheet…",
    options: [
      { label: "Once, and it flows everywhere" },
      { label: "Two or three", points: { admin: 2 } },
      { label: "Four or more, or I'm not sure", points: { admin: 4 }, reason: "The same details get typed into four or more places." },
    ],
  },
  {
    id: "invoiceTime",
    branch: "operations",
    question: "Once a job is done, how long until you're paid?",
    options: [
      { label: "Paid on the spot or the same day" },
      { label: "Within a couple of weeks", points: { cash: 1 } },
      { label: "Weeks, and we chase a lot of overdue invoices", points: { cash: 4 }, reason: "Getting paid takes weeks of chasing." },
    ],
  },

  // ---- The cross-check, asked on both branches -------------------------------------------
  {
    id: "capacity",
    question: "Which is closest to your schedule right now?",
    options: [
      { label: "There are gaps, and we have room for more work", points: { leadflow: 3 }, reason: "There are gaps in your schedule and room for more work." },
      { label: "About right, with a little room to spare" },
      { label: "Packed, and more work would mean more of my own hours", points: { owner: 3 }, reason: "More work would mean more of your own hours." },
      { label: "Packed, and we couldn't deliver much more", points: { hiring: 2, scheduling: 2 }, reason: "Your schedule is packed and you couldn't deliver much more." },
    ],
  },
  {
    id: "revenue",
    question: "Roughly, what does the business bring in a month?",
    options: [{ label: "Under $50k" }, { label: "$50k to $150k" }, { label: "$150k to $500k" }, { label: "More than $500k" }],
  },
];

const QUESTION_BY_ID = new Map(QUIZ_QUESTIONS.map((q) => [q.id, q]));

export function question(id: string): QuizQuestion {
  const q = QUESTION_BY_ID.get(id);
  if (!q) throw new Error(`No question ${id}`);
  return q;
}

export type QuizAnswers = Record<string, number>;

export function branchOf(answers: QuizAnswers): Category | null {
  return answers.branch === 0 ? "growth" : answers.branch === 1 ? "operations" : null;
}

/** The longest path through the quiz, for "about N questions". */
export function longestPath(): number {
  return Math.max(questionsFor({ branch: 0 }).length, questionsFor({ branch: 1 }).length);
}

/** The questions this owner is asked, in order, given the branch they picked (if any yet). */
/**
 * The first question's options for each industry hub (/ai-automation/<slug>), whose
 * roadmap buttons link to /bottleneck?industry=<slug>. One option: it's answered for the
 * visitor and the quiz opens on the next question (Back still changes it). Several: the
 * question shows just those, with the catch-all and a way to see every option.
 */
export const TRADE_BY_HUB: Record<string, string[]> = {
  "accounting-firms": ["Accounting firm"],
  "tax-firms": ["Tax firm"],
  "audit-firms": ["Audit firm"],
  "insurance-agencies": ["Insurance agency"],
  "healthcare-practices": ["Dental practice", "Medical or walk-in clinic", "Veterinary clinic", "Another healthcare practice"],
  "logistics-companies": ["Logistics company"],
  "home-services": ["HVAC", "Plumbing", "Electrical or another trade"],
  "construction-companies": ["Construction company"],
  "coaching-businesses": ["Coaching business"],
  "info-product-businesses": ["Info product business"],
  "law-firms": ["Law firm"],
};

/** The trade question's option indexes for a hub, or null for an unknown or missing one. */
export function tradeOptionsFor(hub: string | null | undefined): number[] | null {
  const labels = hub ? TRADE_BY_HUB[hub] : undefined;
  if (!labels) return null;
  const options = QUIZ_QUESTIONS.find((q) => q.id === "trade")?.options ?? [];
  const found = labels.map((l) => options.findIndex((o) => o.label === l)).filter((i) => i >= 0);
  return found.length ? found : null;
}

export function questionsFor(answers: QuizAnswers): QuizQuestion[] {
  const branch = branchOf(answers);
  return QUIZ_QUESTIONS.filter((q) => !q.branch || q.branch === branch);
}

// ---------------------------------------------------------------------------
// Scoring
// ---------------------------------------------------------------------------

export type QuizScore = {
  /** The category the owner picked at the fork. */
  chosen: Category | null;
  category: Category;
  primary: SubId;
  secondary: SubId | null;
  pressure: Record<SubId, number>;
  /** The top candidates in the winning category, for "not quite". */
  candidates: SubId[];
  reasons: string[];
  /**
   * Set when the cross-checks point to the other category than the one the owner picked.
   * Never shown to the owner (Blake, 30 Nov 2026: the result just states the constraint
   * found); it goes into the stored lead as context for the sales call.
   */
  mismatch: { from: Category; to: Category; why: string } | null;
  outcome: Outcome;
  /** A business we'd usually start with: 5 or more people and $50k a month or more. */
  fit: boolean;
  /** True when the owner picked the constraint themselves after "not quite". */
  picked: boolean;
};

const ORDER = [...SUBS_BY_CATEGORY.growth, ...SUBS_BY_CATEGORY.operations];

/** Highest pressure first. On a tie, the owner's own pick goes first, then list order. */
function rank(ids: SubId[], pressure: Record<SubId, number>, own?: SubId): SubId[] {
  const tie = (id: SubId) => (id === own ? -1 : ORDER.indexOf(id));
  return [...ids].sort((a, b) => pressure[b] - pressure[a] || tie(a) - tie(b));
}

/** The constraint the owner named on the biggest-focus question, if they've answered it. */
export function ownPick(answers: QuizAnswers): SubId | undefined {
  const id = answers.branch === 0 ? "focusGrowth" : answers.branch === 1 ? "focusOps" : null;
  const o = id ? question(id).options[answers[id]] : undefined;
  return o ? (Object.keys(o.points ?? {})[0] as SubId) : undefined;
}

/**
 * `pick` is the constraint the owner chose after answering "not quite" to the confirmation.
 * It wins, whatever the scoring said.
 */
export function scoreQuiz(answers: QuizAnswers, pick?: SubId | null): QuizScore {
  const pressure = Object.fromEntries(ORDER.map((id) => [id, 0])) as Record<SubId, number>;
  const reasonsBy: Partial<Record<SubId, string[]>> = {};

  for (const q of questionsFor(answers)) {
    const i = answers[q.id];
    const o = typeof i === "number" ? q.options[i] : undefined;
    if (!o) continue;
    for (const [key, n] of Object.entries(o.points ?? {})) {
      const id = key as SubId;
      pressure[id] += n ?? 0;
      if (o.reason && (n ?? 0) > 0) {
        const list = (reasonsBy[id] ??= []);
        if (!list.includes(o.reason)) list.push(o.reason);
      }
    }
  }

  const chosen = branchOf(answers);
  let category: Category = chosen ?? "operations";
  let mismatch: QuizScore["mismatch"] = null;

  // The cross-check: more leads won't help a business that can't deliver what it has, and
  // more systems won't fill a schedule with gaps in it.
  const capacity = answers.capacity;
  if (chosen === "growth" && (capacity === 2 || capacity === 3)) {
    category = "operations";
    mismatch = {
      from: "growth",
      to: "operations",
      why: "Their schedule is packed and they couldn't take on more without more of the owner or the team, so more leads would pile up at the door.",
    };
  } else if (chosen === "operations" && capacity === 0) {
    category = "growth";
    mismatch = {
      from: "operations",
      to: "growth",
      why: "There are gaps in their schedule and room for more work, so the work coming in is what's holding them back.",
    };
  }

  const own = ownPick(answers);
  const ranked = rank(SUBS_BY_CATEGORY[category], pressure, own);
  // For "not quite": only constraints the answers actually point to (at least one).
  const candidates = ranked.filter((id) => pressure[id] > 0).slice(0, 3);
  if (!candidates.length) candidates.push(ranked[0]);
  let primary: SubId = ranked[0];
  if (pick && Object.hasOwn(CONSTRAINTS, pick)) {
    primary = pick;
    category = CONSTRAINTS[pick].category;
  }
  const secondary =
    rank(SUBS_BY_CATEGORY[category], pressure, own).find((id) => id !== primary && pressure[id] > 0) ??
    (mismatch ? rank(SUBS_BY_CATEGORY[mismatch.from], pressure, own)[0] : null);

  const team = answers.team;
  const revenue = answers.revenue;
  const fit = (typeof team !== "number" || team >= 1) && (typeof revenue !== "number" || revenue >= 1);

  return {
    chosen,
    category,
    primary,
    secondary: secondary ?? null,
    pressure,
    candidates,
    reasons: reasonsBy[primary] ?? [],
    mismatch: pick ? null : mismatch,
    outcome: OUTCOMES[answers.outcome] ?? OUTCOMES[0],
    fit,
    picked: Boolean(pick),
  };
}

/** "So it sounds like, if we could fix X, you could Y. Is that right?" */
export function confirmation(score: QuizScore): string {
  return `So it sounds like, if we could fix ${CONSTRAINTS[score.primary].name.toLowerCase()}, you could ${score.outcome.phrase}. Is that right?`;
}

/** The line that ties the fix to the owner's outcome, on the result. */
export function bridge(score: QuizScore): string {
  const c = CONSTRAINTS[score.primary];
  return `Fixing ${c.name.toLowerCase()} ${c.payoff}. That's how you ${score.outcome.phrase}.`;
}

/**
 * The screen after the biggest-focus question: the owner's outcome and their own guess at
 * the problem, in their words, and why we check it.
 */
export function direction(answers: QuizAnswers): { title: string; body: string[] } {
  const outcome = OUTCOMES[answers.outcome] ?? OUTCOMES[0];
  const branch = branchOf(answers) ?? "operations";
  const focusId = branch === "growth" ? "focusGrowth" : "focusOps";
  const focus = question(focusId).options[answers[focusId]];
  // Bold pass 30 Nov 2026 (DRAFT, for Blake): the title plays back what the owner said, and the
  // last line pushes on their guess (cause, not symptom) before the diagnostic questions.
  return {
    title: "Here's what you told us.",
    body: [
      `You want to ${outcome.phrase}.`,
      focus
        ? `And you think what's stopping you is: "${focus.label.charAt(0).toLowerCase()}${focus.label.slice(1)}."`
        : `And you think what's stopping you is ${CATEGORIES[branch].short}.`,
      // Copy pass 30 Nov 2026 (DRAFT, for Blake): tightened, same meaning.
      "Could be. But the thing that hurts most isn't always the thing holding you back. The next few questions find the one step everything else waits on, so we go after the cause, not the symptom.",
    ],
  };
}

/**
 * The usual fixes, and why they stall. Shown on every result, before our approach.
 * Copy pass 30 Nov 2026 (DRAFT, for Blake): "Do it yourself" added first, because it's the fix
 * most owners reach for and the one that costs them the business they meant to own; `ours` now
 * ends the way the home hero does (found and automated as you grow).
 * Bold pass 30 Nov 2026 (DRAFT, for Blake): each fix now ends on the moment it fails, "Do it
 * yourself" names what it costs the owner (the reason they went out on their own), and `ours`
 * opens on the contrast with a demo.
 */
export const USUAL_FIXES = {
  title: "Three fixes that don't stick",
  items: [
    { title: "Do it yourself", body: "Free on paper. It costs your evenings, your weekends and the reason you went into business for yourself, and the business still can't run a week without you." },
    { title: "Hire someone", body: "A salary, someone else to manage, and months before they're up to speed. Then you grow, and the same step jams again." },
    { title: "Buy an AI tool", body: "Another login, picked from a demo instead of from where your work actually waits. A few months later, nobody opens it." },
  ],
  // 15 Dec 2026 (DRAFT, for Blake): the offer's order (P&L, build, verify, then the next one), in place of measuring hours.
  ours: "We start from your numbers, not a demo. We go through your P&L, find what AI can cut or bring in, build the fix and prove it in your actual spend before we invoice. Then we take on the next one, so each new hold-up gets fixed as you grow, instead of landing back on your desk.",
} as const;

/** The plain-text summary of a result, for an email. */
export function quizSummary(answers: QuizAnswers, score: QuizScore): string {
  const lines = questionsFor(answers).map((q) => `${q.question} ${q.options[answers[q.id]]?.label ?? "(skipped)"}`);
  const head = [`Goal: ${score.outcome.label}`, `Constraint: ${CATEGORIES[score.category].name}, ${CONSTRAINTS[score.primary].name}`];
  if (score.secondary) head.push(`Next in line: ${CONSTRAINTS[score.secondary].name}`);
  return [...head, "", "Answers:", ...lines].join("\n");
}
