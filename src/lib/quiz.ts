/**
 * The Bottleneck Finder (Blake, 30 Nov 2026). A branching diagnosis, run like a good sales
 * conversation:
 *
 *   1. The basics: trade and team size.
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
 *      advise, what we'd build, what we'd measure), how fixing it gets them to their outcome,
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
  /** The course of attack, in three parts: what we'd advise, build and measure. */
  advise: string;
  build: string;
  measure: string;
  /** Finishes "Fixing <name> …", and leads into the owner's outcome. */
  payoff: string;
  service?: { href: string; label: string };
};

const SEO = { href: "/services/seo-and-review-management", label: "SEO and Review Management" };
const VOICE = { href: "/services/ai-voice-receptionist", label: "AI Voice Receptionist" };
const SMS = { href: "/services/lead-nurture-sms", label: "Lead Nurture SMS" };

export const CONSTRAINTS: Record<SubId, Constraint> = {
  // ---- Marketing and sales: getting and winning the work --------------------------------
  leadflow: {
    id: "leadflow",
    category: "growth",
    name: "Lead flow",
    symptom: "Not enough of the right leads coming in",
    cost: "You're paying for a team with room to spare, and without a predictable flow of leads every slow week comes as a surprise.",
    advise: "Find out which channels actually book jobs, put more into those and cut the rest. Most owners can't say which channel paid for itself last month.",
    build: "Tracking on every call and form, so each booked job traces back to where it came from, and the getting-found work (your Google listing, reviews and ads) aimed at the jobs you want most.",
    measure: "Booked jobs a week, and the cost of each booked job by channel.",
    payoff: "fills the schedule with the work you actually want",
    service: SEO,
  },
  speed: {
    id: "speed",
    category: "growth",
    name: "Speed to lead",
    symptom: "Calls and enquiries slip through before we reply",
    cost: "Many people contact more than one business and go with whoever answers first, so a slow reply hands the job to someone else.",
    advise: "Set a standard: every call answered or returned within minutes, and every enquiry replied to within the hour.",
    build: "An AI receptionist for overflow and after-hours calls that says it's an AI, and instant replies to web and text enquiries that ask the right questions and book the visit.",
    measure: "Missed calls, and minutes from enquiry to first reply.",
    payoff: "turns the calls and clicks you already get into booked jobs",
    service: VOICE,
  },
  followup: {
    id: "followup",
    category: "growth",
    name: "Follow-up",
    symptom: "Leads and quotes go cold because nobody follows up",
    cost: "Leads you paid to get and quotes you took the time to write go cold, and they go to whoever follows up.",
    advise: "Decide how long every lead and open quote gets followed up, how often, and what each message says.",
    build: "Every lead and open quote followed up on schedule until there's a yes or a no, without anyone having to remember.",
    measure: "Leads and quotes followed up to an answer, and jobs won from follow-up.",
    payoff: "wins back work you've already paid to get",
    service: SMS,
  },
  closing: {
    id: "closing",
    category: "growth",
    name: "Closing quotes",
    symptom: "Quotes go out but don't turn into jobs",
    cost: "Every quote that doesn't close is a visit, a drive and an evening of writing that paid nothing.",
    advise: "Give every quote options instead of one price, send it before you leave the driveway, and agree what happens on day 2, 5 and 10 if there's no answer.",
    build: "Quotes drafted from visit notes and photos the same day, laid out as options, and followed up on schedule until there's an answer.",
    measure: "Close rate, and days from visit to quote.",
    payoff: "turns more of your visits into paid work",
  },
  offer: {
    id: "offer",
    category: "growth",
    name: "Offer and pricing",
    symptom: "We lose too many jobs on price",
    cost: "Competing on price means more work for less margin, and that makes every other constraint worse.",
    advise: "Package what you do so it's compared on value, not on your hourly rate: tiered options, a guarantee, and a maintenance or membership plan only you offer.",
    build: "Quotes that lead with options and plans, and a system that offers the plan to every customer after the job.",
    measure: "Average ticket, margin per job, and plan sign-ups.",
    payoff: "makes every job worth more",
  },
  reputation: {
    id: "reputation",
    category: "growth",
    name: "Reviews and referrals",
    symptom: "Not enough reviews or referrals",
    cost: "People read your reviews before they call, and a thin or stale profile sends them to the business that looks busier.",
    advise: "Ask every customer the same way, at the moment they're happiest, and make referring you easy.",
    build: "Review requests sent after every job, replies drafted for you to approve, and a referral ask built into follow-up.",
    measure: "New reviews a month, and jobs from referrals.",
    payoff: "makes more of the people who find you choose you",
    service: SEO,
  },
  retention: {
    id: "retention",
    category: "growth",
    name: "Repeat customers",
    symptom: "Customers use us once and we never hear from them again",
    cost: "Winning a new customer usually costs more than keeping one, so every customer who drifts away has to be paid for again.",
    advise: "Decide what every customer should hear from you each year, and offer a plan that gives them a reason to come back.",
    build: "Reminders, maintenance offers and check-ins that go out on their own to customers who opted in.",
    measure: "Repeat-customer rate, and revenue from past customers.",
    payoff: "earns more from customers you already have",
    service: SMS,
  },

  // ---- Operations and systems: delivering without the owner in the middle -------------
  owner: {
    id: "owner",
    category: "operations",
    name: "Owner dependency",
    symptom: "Too much runs through me",
    cost: "The business can only move as fast as you can answer, and a week off means everything waits.",
    advise: "Write down which decisions need you and which don't, with clear limits, and hand the rest to roles rather than people.",
    build: "Approvals that follow your rules happen on their own, your team's everyday questions get answered from your own playbook, and only real exceptions reach your phone.",
    measure: "Decisions waiting on you each week, and your hours in the day-to-day.",
    payoff: "means decisions stop waiting on you",
  },
  process: {
    id: "process",
    category: "operations",
    name: "Undocumented processes",
    symptom: "How we do things lives in people's heads",
    cost: "Quality depends on who's working that day, and every new hire learns by shadowing someone who could be doing the work.",
    advise: "Write down how your core jobs are done, step by step, starting with the ones that go wrong most often.",
    build: "Your processes turned into checklists and an AI assistant your team can ask on the job, so the right way is the easy way.",
    measure: "Callbacks and rework, and how long until a new hire works unsupervised.",
    payoff: "makes the work consistent without you watching it",
  },
  scheduling: {
    id: "scheduling",
    category: "operations",
    name: "Scheduling and dispatch",
    symptom: "The schedule is constant chaos",
    cost: "Crews drive past each other, gaps go unfilled, and someone spends the day on the phone rearranging it.",
    advise: "Set clear rules for job length, territory and priority, so the schedule isn't rebuilt by hand every morning.",
    build: "Jobs booked into the right slot by type and area, changes sent to the team and the customer automatically, and cancellations refilled from a waitlist.",
    measure: "Jobs per person per day, and drive time.",
    payoff: "fits more paid work into the same team's week",
  },
  hiring: {
    id: "hiring",
    category: "operations",
    name: "Hiring and training",
    symptom: "We can't find or train good people fast enough",
    cost: "Growth stops at the size of your team, and every new hire takes months before they pay for themselves.",
    advise: "Define each role by what it delivers and write the training down, so you can hire for attitude and train the skill.",
    build: "AI job aids that let newer team members handle work that used to take years of experience, and recruiting follow-up that runs on its own.",
    measure: "Time to hire, and time until a new hire works unsupervised.",
    payoff: "lets the people you can hire do more of the skilled work",
  },
  admin: {
    id: "admin",
    category: "operations",
    name: "Admin and data entry",
    symptom: "We're buried in admin and typing the same thing twice",
    cost: "Skilled people spend paid hours copying details between systems, and mistakes creep in at every copy.",
    advise: "Pick one place each piece of information lives, and stop entering anything twice.",
    build: "Your tools connected, so a job's details flow from the call to the schedule to the invoice without anyone retyping them.",
    measure: "Hours a week on admin, by role.",
    payoff: "gives your team back the hours they spend typing",
  },
  cash: {
    id: "cash",
    category: "operations",
    name: "Invoicing and cash flow",
    symptom: "We're slow to invoice and slower to get paid",
    cost: "You've done the work and bought the parts, but the money sits in unbilled jobs and overdue invoices.",
    advise: "Set one rule for when a job is finished and invoiced, and take payment on the spot wherever you can.",
    build: "Finished jobs become invoices with a payment link the same day, and overdue ones get reminders without anyone chasing.",
    measure: "Days from job done to paid, and the overdue total.",
    payoff: "turns finished work into cash faster",
  },
  visibility: {
    id: "visibility",
    category: "operations",
    name: "Visibility on the numbers",
    symptom: "I don't know my numbers until it's too late",
    cost: "Without weekly numbers you find problems after they've cost you, and you can't tell what's working.",
    advise: "Pick the five numbers that tell you how the week went, and look at them every Monday.",
    build: "A weekly scorecard built from your own systems and sent to your phone, with no one compiling it.",
    measure: "Whether last week's numbers are in front of you on Monday morning.",
    payoff: "lets you run the business from the numbers instead of from the job site",
  },
  communication: {
    id: "communication",
    category: "operations",
    name: "Customer updates",
    symptom: "Customers keep calling to ask what's happening",
    cost: "Every \"when will you be here?\" call takes someone off real work, and customers left wondering are the ones who complain.",
    advise: "Decide what a customer should hear at each stage of a job, before they have to ask.",
    build: "Confirmations, on-the-way texts and job updates that go out on their own, so customers know what's happening without calling.",
    measure: "Status calls coming in each week.",
    payoff: "frees your phones and your people for real work",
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
    question: "What kind of service business do you run?",
    options: [
      { label: "HVAC" },
      { label: "Plumbing" },
      { label: "Electrical or another trade" },
      { label: "Dental practice" },
      { label: "Medical or walk-in clinic" },
      { label: "Veterinary clinic" },
      { label: "Law firm" },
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
  return {
    title: "Here's where we're heading.",
    body: [
      `You want to ${outcome.phrase}.`,
      focus
        ? `And you think what's in the way is: "${focus.label.charAt(0).toLowerCase()}${focus.label.slice(1)}."`
        : `And you think what's in the way is ${CATEGORIES[branch].short}.`,
      "The thing that hurts most isn't always the thing holding you back. A business only moves as fast as its slowest step, so the next few questions check where that step really is.",
    ],
  };
}

/** The usual fixes, and why they stall. Shown on every result, before our approach. */
export const USUAL_FIXES = {
  title: "Why the usual fixes don't stick",
  items: [
    { title: "Hire someone", body: "It adds a salary and someone to manage, and as you grow the same step jams again." },
    { title: "Buy an AI tool", body: "It adds another login, chosen from a demo rather than from where your work actually waits, so it rarely gets used." },
  ],
  ours: "We start from your numbers. We advise you on what to change, build the automation at the step that's holding you back, then measure it and move to the next one.",
} as const;

/** The plain-text summary of a result, for an email. */
export function quizSummary(answers: QuizAnswers, score: QuizScore): string {
  const lines = questionsFor(answers).map((q) => `${q.question} ${q.options[answers[q.id]]?.label ?? "(skipped)"}`);
  const head = [`Goal: ${score.outcome.label}`, `Constraint: ${CATEGORIES[score.category].name}, ${CONSTRAINTS[score.primary].name}`];
  if (score.secondary) head.push(`Next in line: ${CONSTRAINTS[score.secondary].name}`);
  return [...head, "", "Answers:", ...lines].join("\n");
}
