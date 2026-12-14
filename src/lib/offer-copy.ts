/**
 * The site's words that aren't about one line of work. The private price list is
 * src/lib/menu.ts, and no price from it prints on a marketing page (Blake, 2026-11-05).
 *
 * ============================================================================
 * DRAFT: FOR BLAKE TO CONFIRM BEFORE THIS BRANCH SHIPS.
 * Everything marked `TODO(Blake)` or `DRAFT` below is wording he has not signed
 * off. The gate is real: a Vercel production build fails until
 * `offerCopyConfirmed` is true in src/lib/launch-gate.json.
 *
 * Proof rule (Blake, 2026-11-05): voluntary admissions stay off the site. No "Devize
 * is new", "no client yet", "in pilot", no "would" or "meant to" about something in
 * a plan, no list of what we don't promise, and no line that explains a word to
 * the reader. That governs what we volunteer, not what's true. We still never claim
 * clients, results, experience or certifications we lack: no testimonial, logo,
 * client count, case study, result, percentage lift, award, years in business or
 * money managed, no Google Partner status or certification, no promise of a rank,
 * date, lead count or booked job, and nothing that implies past client campaigns.
 * Expertise shows through what is true: our own counted scans with date and basis,
 * the audit and the sample, specific method, each trade's rules, and the terms.
 * ============================================================================
 */

export const EMAIL = "admin@devize.ai";

// ---------------------------------------------------------------------------
// Positioning
// ---------------------------------------------------------------------------

/**
 * The label, lower case in running text: it describes what Devize is and is not
 * a brand name (no trademark search was run). Repositioned 2026-11-30 (Blake): "We are
 * strategic and implementation advisors for how AI can be used to automate people's
 * service business so they can work on the business and not in it." Not marketing.
 */
export const LABEL = "AI strategy and implementation advisor";

/** The line under the logo: the footer, the site's metadata and the share image. */
export const TAGLINE = "AI strategy and implementation for service-based businesses.";

/**
 * The one-line positioning, used in page metadata. 1 Dec 2026 (Blake): the promise is what
 * automation returns, in one of three ways: time back to the business, more revenue, or better
 * work than people can do by hand. Not "bottleneck" (his word: borrowed, not ours).
 */
export const POSITIONING =
  "We map how work moves through your service business and automate what pays back the most: time back, more revenue, or better work than doing it by hand. So you can work on the business, not in it.";

// ---------------------------------------------------------------------------
// The thesis (Blake, 2026-11-30). The tailwinds behind the business. Every outside fact
// carries a source from THESIS_SOURCES, read on 2026-11-30.
//
// The e-commerce comparison is printed as our own view.
//
// The software-company line (THESIS_LINE) reached Blake by word of mouth, and no transcript or
// interview found has Alex Hormozi saying it. Blake, 30 Nov 2026: "it doesn't need to be tagged
// as a quote... Just use it." So it's printed as our own line: no quotation marks and no name,
// ever. Blake reworded it on 1 Dec 2026 (no billion-dollar startup thesis).
//
// 1 Dec 2026 (Blake): no investor quotes, funding news or startup lists. Kutcher, Sound
// Ventures and the Y Combinator requests came off ("early 2023 jargon"; everyone knows how much
// money is going into AI, and an owner looking at automation already believes in it).
//
// The AI figures stay as a set (Blake: "They all cumulatively told the story"): 1 in 5 US
// businesses use AI (Census), only 37% of companies in McKinsey's survey say it added anything to
// profit, 6% a significant difference. What came off is McKinsey's "nearly 9 in 10 used AI",
// which read as contradicting 1 in 5 (a global survey vs. all US businesses).
// ---------------------------------------------------------------------------

export const THESIS_SOURCES = {
  ecommerce: { label: "U.S. Census Bureau: Quarterly Retail E-Commerce Sales, third quarter 2026 (released 19 November 2026)", url: "https://www.census.gov/retail/ecommerce.html" },
  ecommerce1999: { label: "FRED: E-Commerce Retail Sales as a Percent of Total Sales, from the fourth quarter of 1999", url: "https://fred.stlouisfed.org/series/ECOMPCTSA" },
  aiUse: { label: "U.S. Census Bureau, May 2026: AI use by businesses (Business Trends and Outlook Survey)", url: "https://www.census.gov/library/stories/2026/05/ai-use-businesses.html" },
  mckinsey: { label: "McKinsey: The state of AI in 2026, On the road to ROI (survey of 1,719 participants, 4 May to 8 June 2026)", url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai" },
} as const;

/** The line from Blake's brief, as our own. Never in quotation marks, never with a name. */
export const THESIS_LINE = "Service businesses of the future will be software companies masquerading as service companies.";

/** The public numbers behind the home page's band. Each prints with its basis. */
export const ADOPTION_COUNTS: { count: string; label: string }[] = [
  { count: "1 in 5", label: "US businesses use AI today" },
  { count: "Only 37%", label: "of companies in a 2026 survey say AI has added anything to profit" },
  { count: "6%", label: "say it has made a significant difference" },
];

/**
 * McKinsey's 2026 State of AI: 37% attribute at least some EBIT impact to AI, and about 6% (its
 * "high performers") attribute 5% or more of EBIT and call the impact significant. Read 30 Nov
 * 2026. Its "nearly 9 in 10 use AI" is left out on purpose (see the note above THESIS_SOURCES).
 */
export const IMPACT_BASIS =
  "Profit: McKinsey's State of AI survey, 1,719 participants in 97 countries, 4 May to 8 June 2026. 37% attributed any EBIT impact to AI, and about 6% a significant one.";

export const ADOPTION_BASIS =
  `AI use: U.S. Census Bureau Business Trends and Outlook Survey, 17% to 20% of businesses from December 2025 to May 2026. ${IMPACT_BASIS}`;

/** The e-commerce figures, now printed under What We Do's numbers. */
export const ECOMMERCE_BASIS =
  "E-commerce share: U.S. Census Bureau, seasonally adjusted, fourth quarter 1999 and third quarter 2026.";

/**
 * The home page's numbers band (Blake, 30 Nov 2026: "skip the noise"). DRAFT: for Blake to
 * confirm. Copy pass 30 Nov 2026: "how early it still is" reads off the 1-in-5 figure printed
 * right under it, without restating any number.
 * Bold pass 30 Nov 2026 (DRAFT, for Blake): the head contrasts the pitch with the payoff (the 37%
 * and 6% figures under it), and the body turns the gap into the reader's opening against
 * competitors. Still no number restated outside the band, so every figure keeps its footnote.
 * 1 Dec 2026 (Blake): his point in place of the old head: most people have used AI to make
 * themselves faster, but the business as a whole hasn't been wired together, and a faster person
 * only moves the pile-up to the next hand-off. (His picture: workers are the cell's mitochondria,
 * the business needs a brain. It's said here in plain words.) The figures under it carry the
 * rest: 1 in 5 backs "few businesses", and 37% and 6% that using AI isn't the same as it paying.
 * DRAFT: for Blake.
 */
export const NOISE = {
  head: "Plenty of people use AI. Few businesses run on it.",
  body: "Your people may already use AI to write an email or look something up faster. That makes one person quicker, not the business. The work still moves between people by hand, so when one of them speeds up, it just piles up at the next hand-off. The payoff comes when the business works as one system, with the calls, scheduling, follow-ups and paperwork connected and measured. That's what we build.",
} as const;

/**
 * "Sound familiar?" (Blake, 30 Nov 2026): owners go into business for freedom, and without
 * systems the business takes it back. In order: the pain, the recognition that this is how
 * service businesses go without systems, AI flipping it, THESIS_LINE, and what we do about it.
 * No survey figures (the Census and Gallup lines came off at Blake's word); the list is our
 * reasoning about a typical service business, not a claim about anyone. DRAFT: for Blake to
 * confirm.
 * Bold pass 30 Nov 2026 (DRAFT, for Blake): `head` is locked (Blake's words). Everything under it
 * is rewritten as moments from the owner's week, a day off spent on texts added, and the close now
 * names both reasons: growth without hires, and the business no longer running through the owner.
 * The list stays free of numbers on purpose ("half the day" came out with the rest).
 * 1 Dec 2026 (Blake: "we target many industries"): every line has to fit all six on
 * /industries, trades, clinics and law firms alike. Out went "on a job", the quotes and "job
 * details"; the slow reply to someone asking a price or a time is its own line now, and the
 * lines run across the business: the front desk, the back office, the owner's week, and the
 * last tool that didn't stick. DRAFT: for Blake.
 */
export const PAIN = {
  eyebrow: "Sound familiar?",
  /** The headline, with the last "business" set in bold italics (Blake, 30 Nov 2026). */
  head: { before: "You started a business to be your own boss, and now the ", em: "business", after: " is." },
  lead: "Everything still runs through you. Here's what that looks like:",
  items: [
    "The phone rings while everyone's busy with someone else. The caller hangs up and tries the next name on the list.",
    "Someone asks what you charge or when you can fit them in, and the answer waits until somebody has a minute.",
    "You catch up on paperwork at the kitchen table after the kids are asleep.",
    "Your best people burn their day typing the same details into three different systems.",
    "You take a day off and spend it answering texts from the office.",
    "You tried an AI tool. Nobody uses it now, and nobody can tell you what it paid back.",
  ],
  recognition: "It isn't you, and it isn't your people. It's what a service business turns into without systems. Every new customer takes more of your hours, then another hire, and the business moves only as fast as you do. You didn't build a business you own. You built a job you can't quit.",
  flip: "AI changes the math. The calls, follow-ups, scheduling and paperwork that used to mean another hire can now run on systems. Systems answer at 2am, never forget a follow-up, and take on more work without another salary.",
  close: "We build those systems into the business you already run. It keeps charging service prices, starts running like software, and stops running through you.",
} as const;

/**
 * The first tailwind: our own reading of the e-commerce shift, with the Census numbers.
 * `body` is the cited figure and prints with its footnote; `next` is our reasoning and prints
 * after it. DRAFT: for Blake to confirm. Copy pass 30 Nov 2026: the "shops that called it a fad
 * aren't around" guess came out (a hedged fear claim with nothing behind it), and the stakes
 * are now the competitor who automates first, from Blake's brief.
 * Bold pass 30 Nov 2026 (DRAFT, for Blake): `body` (the cited figure) is untouched. The title says
 * service businesses are next, as our own reading; `next` makes the first mover concrete and ends
 * on the customer's side of it. No forecast of anyone closing, no new number.
 * 1 Dec 2026 (Blake): this is now the only place the first mover appears, after the evidence,
 * and it names what the first mover gets: the customers you're too stretched to get back to.
 * The work it lists is PAIN.flip's (calls, scheduling, follow-ups, paperwork), which every
 * trade has, not one trade's quotes. DRAFT: for Blake.
 */
export const ECOMMERCE_TAILWIND = {
  title: "Retail already went through this. Service businesses are next.",
  body: "Online sales went from under 1% of US retail in 1999 to 17.9% today.",
  next: "AI is that shift for service businesses, and it's early. Somebody in your market will be first to put the calls, scheduling, follow-ups and paperwork on systems, and take on more work without adding a hire. The customers you're too stretched to get back to will end up with them. Every month you wait is another month you compete with that business by hand.",
} as const;

/**
 * TODO(Blake): clear this name before launch. "BookingOS" is already used by other
 * products: a vacation-rental product on Capterra and a German live-booking tool.
 * Nobody has searched the trademark register. Change it here and it changes
 * everywhere it shows.
 * TODO(Blake): your Conversion section below is the one place on the marketing pages
 * meant to use this name. Its sentences are only true once it can be delivered on order,
 * and no system is built, so nothing else on the site names it or says it exists. The
 * plan on file is a white-label product at $297 a month, or $594 with a HIPAA add-on
 * that can't be cancelled.
 */
export const BOOKING_OS = "BookingOS";

// ---------------------------------------------------------------------------
// /what-we-do and the home page. Rewritten 2026-11-30 around AI transformation and the
// theory of constraints; Blake's 5 Nov "Clicks, Conversion, The Flywheel" text is in git
// history. `sub` is only the small label beside each title. The same proof rule holds:
// these describe how we work, never a result, and nothing implies past clients.
// ---------------------------------------------------------------------------

/**
 * What We Do's opening (Blake, 30 Nov 2026): "We do one thing that is very broadly
 * encompassing. We diagnose how AI can best benefit your business and implement and manage the
 * systems." What we build is bespoke, so the page names the one engagement, not a menu of
 * services; case studies (src/lib/case-studies.ts) show what it changed. The subhead is the copy
 * pass's line (both reasons: growth without hires, and the owner's own hours). DRAFT: for Blake
 * to confirm.
 * Bold pass 30 Nov 2026 (DRAFT, for Blake): the title is locked; the subhead keeps both reasons
 * and makes the owner's hours concrete (an evening).
 */
export const WHAT_WE_DO_HERO = {
  title: "We diagnose how AI can best benefit your business, then implement and manage the systems.",
  subhead: "So the business grows without another hire, or another one of your evenings.",
} as const;

/**
 * The "What We Do" links in the header menu and the footer (30 Nov 2026): parts of the What We
 * Do page and the quiz, in place of the seven service pages, which are unlisted now. Add a
 * "Case studies" link (/what-we-do#case-studies) once the first one is in src/lib/case-studies.ts.
 */
export const WHAT_WE_DO_LINKS = [
  { href: "/what-we-do#engagement", label: "Diagnose, implement, manage" },
  { href: "/what-we-do#how-we-do-it", label: "How we do it" },
  // 1 Dec 2026: one label per anchor; the home page links here as "How we track the time".
  { href: "/what-we-do#how-we-work", label: "How we track the time" },
  { href: "/bottleneck", label: "Get your Personalized AI Roadmap" },
];

/**
 * The one engagement, in three parts (Blake, 30 Nov 2026). The five steps in HOW_WE_DO_IT are
 * how each part is done: Diagnose is Measure, Map and Roadmap; Implement is Build; Manage is
 * Repeat, plus running what we built. DRAFT: for Blake to confirm.
 * Bold pass 30 Nov 2026 (DRAFT, for Blake): the intro says why there's no menu in one line and
 * that we don't leave after the build; each part now ends on what it means for the owner.
 * 1 Dec 2026 (Blake): "No two businesses are the same, however they do have commonalities." And
 * the ladder in, each with one name: the free Personalized AI Roadmap (the three-minute quiz, a
 * quick diagnostic), then the free diagnostic mapping call for the fuller picture (the sales
 * call), then the engagement.
 */
export const ENGAGEMENT = {
  eyebrow: "One engagement, start to finish",
  head: "Diagnose. Implement. Manage.",
  intro: "There's no menu of services. No two businesses are the same, even if most share the same kinds of work, so what we build is made for yours. How we work never changes: three parts, one engagement, and we don't leave after the build.",
  parts: [
    {
      title: "Diagnose",
      body: "We measure where every hour in the business goes, map how work moves from first call to paid invoice, and rank what's worth automating by what it returns. Before any of that, the free Personalized AI Roadmap gives you a quick first read, and a free diagnostic mapping call goes further.",
    },
    {
      title: "Implement",
      body: "We build one step at a time into the tools you already run, connect it, and train your people on it. Every step starts with a before number and a target, so nobody has to take our word for it.",
    },
    {
      title: "Manage",
      body: "We run and maintain what we build, keep measuring, and take on the next step as soon as the numbers point to it. The systems keep getting better, and you're not the one babysitting them.",
    },
  ],
} as const;

export const HOW_WE_DO_IT_HEADING = "How we do it";

/**
 * Repositioned 2026-11-30 (Blake). The idea: a business moves only as fast as its slowest
 * step, so work anywhere else doesn't raise output. DRAFT: for Blake to confirm.
 *
 * Voice rule (Blake, 30 Nov 2026): Devize is the source of truth. The method and the thesis
 * are stated as ours, never credited to the thinkers behind them (no Goldratt, no Hormozi as
 * an author of the idea). Outside names appear only beside data we cite: statistics, the
 * investor quote and the Y Combinator requests. The titles also label the ring in flywheel.tsx, so
 * keep them to one short word each.
 *
 * Copy pass 30 Nov 2026 (DRAFT, for Blake): "often for the first time" and "Often it's the
 * owner" came out, because "often" reads as experience with clients we don't have. Map now
 * ends on the owner's time, and Repeat on the hire it saves.
 *
 * Bold pass 30 Nov 2026 (DRAFT, for Blake): titles unchanged (they label the flywheel). Subs and
 * bodies rewritten: Measure counts the owner in, Map names the owner as the constraint when
 * everything waits on them, Roadmap and Build end on proof, Repeat on the hire it heads off.
 *
 * 1 Dec 2026 (Blake): no "bottleneck" or "constraint". The promise is what a step returns: time
 * back, more revenue, or better work than by hand. Map shows where the time goes and where work
 * waits; Roadmap ranks by return against cost (the one rule, everywhere); Repeat checks each step
 * delivered. The paid Roadmap says it's built on measured hours, so it isn't mistaken for the
 * free Personalized AI Roadmap, which is built on quiz answers.
 */
export const HOW_WE_DO_IT: { title: string; sub: string; body: string }[] = [
  {
    title: "Measure",
    sub: "Every hour, accounted for",
    body: "For two weeks, everyone in the business, you included, logs what they worked on in a quick daily check-in. We pull the timestamps your tools already keep: calls, calendar, jobs, quotes and invoices. AI sorts all of it into tasks, so you see your week in hours, by person and by task.",
  },
  {
    title: "Map",
    sub: "See where the time goes",
    body: "We draw how work moves through the business, from the first call to the paid invoice, and lay those hours on top. You see where the time goes and where work sits waiting. If every schedule change, every approval and every follow-up waits for you, the business is waiting on you. Not your effort. Your hours.",
  },
  {
    title: "Roadmap",
    sub: "What to automate, in order",
    body: "Every step we could automate gets ranked by what it would return, in time back, more revenue or better work than doing it by hand, against what it costs to build and run. That's your full roadmap, built on measured hours instead of quiz answers: what we'd automate first, what comes next, and what isn't worth the money.",
  },
  {
    title: "Build",
    sub: "One step, done properly",
    body: "We build one step, wire it into the tools you already use and train the people who'll use it. Every step starts with two numbers: where it stands today, and the target.",
  },
  {
    title: "Repeat",
    sub: "Then the next step",
    body: "The tracking keeps running. Once a step is live, we check it delivered what the roadmap said it would. Then whatever would return the most now becomes the next step, so as you grow, the next hold-up gets found before the only answer left is another hire.",
  },
];

/**
 * How the tracking works, for /what-we-do (Blake, 30 Nov 2026). DRAFT: for Blake to
 * confirm. Every line describes how we'd run it, so the two weeks, the daily check-in and
 * the "never" list all have to be true of the first engagement. The example is invented
 * and says so on the page.
 */
// Bold pass 30 Nov 2026 (DRAFT, for Blake): eyebrow, head, intro, panels, caption and note
// rewritten. The facts are the same: two weeks, a daily check-in of a minute or two, the
// timestamps in your own tools, and the "never" list unchanged in substance. The example's
// numbers are unchanged and it still says it's invented.
export const TIME_TRACKING = {
  eyebrow: "Before we build anything",
  head: "Two weeks. Every hour. Then we know where to start.",
  // Copy pass 30 Nov 2026 (DRAFT, for Blake): second person, and the owner's own hours named.
  intro: "You already know something is slow. What you don't have is the number: how many hours it eats, and whose. Including yours. So before we automate anything, we build a picture of your week.",
  parts: [
    { title: "What we track", body: "Hours by person and by task: calls, quotes, scheduling, paperwork, marketing, follow-up. And how long work sits waiting between steps, the hours nobody logs." },
    { title: "How we track it", body: "A daily check-in that takes a minute or two, plus the timestamps already sitting in your phone system, calendar, job software and invoices. AI sorts both into one list of tasks." },
    { title: "What we never do", body: "No screen recording. No keystroke logging. Your team knows what's measured and why, and you see the numbers by task and by role." },
  ],
  example: {
    caption: "What the tracking looks like for a six-person HVAC company. Invented for illustration, not a client.",
    rows: [
      { task: "Making ads and posts", who: "Owner", before: 8, after: 1 },
      { task: "Writing quotes", who: "Owner", before: 7, after: 7, next: true },
      { task: "Scheduling calls", who: "Office manager", before: 6, after: 6 },
      { task: "Job paperwork", who: "Technicians", before: 5, after: 5 },
    ],
    note: "Step one cut the owner's ad work from 8 hours a week to 1. Now the tracking shows quoting is where the owner's evenings go, so quoting is next.",
  },
} as const;
// ---------------------------------------------------------------------------
// What stays yours
// ---------------------------------------------------------------------------

/**
 * Replaces "keep everything we built", which isn't true as written: on-page fixes
 * run in the tool's own layer and may stop working when the service stops
 * (search-atlas.md section 1). That caveat lives in Terms 3.6 now, which only works
 * as long as no page claims everything stays.
 * TODO(Blake): you must choose. Either write fixes directly into each client's
 * site, in which case the caveat goes, or keep it. Exporting the fixes and writing
 * them in at the end costs about 2 to 4 hours a client.
 */
export const KEEP_PROMISE =
  "Month to month. Your listing, reviews, ad account and website stay in your name. You add us, and you can remove us any time.";

// ---------------------------------------------------------------------------
// The free audit. Blake, 5 Nov 2026: it isn't a product and isn't pushed as one, so it
// has no name, section or counted list on the site any more. What's left here is where
// its comparison with competitors runs, which prints under the form on the home page.
// ---------------------------------------------------------------------------

/**
 * Where the comparison with competitors runs. Real scans exist for Houston and Dallas
 * (dental and HVAC) and San Antonio (dental). Keep in step with the scraper's
 * market.py and metros.json. The short version, COVERAGE_LINE, prints at the form and on
 * the trade pages, so the full wording doesn't repeat page after page. A product fact, stated
 * plainly.
 * TODO(Blake): "others" says what we will do for a trade or area with no scan. Say
 * whether that's what a plumber, vet, lawyer or clinic really receives.
 */
export const COVERAGE = {
  today: "We can compare you with competitors for dental and HVAC in Houston and Dallas, and dental in San Antonio.",
  others: "Anywhere else, we check your listing, your reviews and your website, and add the comparison when we scan your market.",
} as const;

/** The one line under the home page's form, and under the closing strip on the six trade pages. Same facts as COVERAGE, cut down. */
export const COVERAGE_LINE =
  "We can compare you with competitors for dental and HVAC in Houston and Dallas, and dental in San Antonio. Anywhere else, we check your listing, your reviews and your website, and add the comparison when we scan your market.";

// ---------------------------------------------------------------------------
// Numbers from Devize's own searches. These are about the market, never a result for
// anyone, and every one prints with its basis beside it (FTC substantiation statement).
// Recounted from audit_store.db and the raw scan files on 2026-11-05
// (copy-research/claim_bank.md). They replace the older 5,562, which counted file names.
// Scans add rows when they run, so recount before changing any figure. Each trade keeps
// its own numbers: dental findings don't hold for HVAC, and there are no ranking numbers
// at all for plumbing, law, vet or walk-in. Say who came up, never why, and use no verb
// that promises a change.
// ---------------------------------------------------------------------------

export const MEASURED_COUNTS: { count: string; label: string }[] = [
  { count: "7,822", label: "local map searches" },
  { count: "151,152", label: "ranked results" },
  { count: "6,829", label: "local businesses in those results" },
  { count: "4,958", label: "Google reviews analyzed" },
];

// Claim bank: "phone searches from set spots". Never say real phones, driving around or
// the Google Maps app. It is Google's local results list through a data service, set to
// mobile.
const SEARCH_BASIS =
  "Phone searches from set spots, for dentists in Houston, Dallas and San Antonio and HVAC companies in Houston and Dallas, 18 September to 4 November 2026, repeat scans included.";

export const MEASURED_BASIS = `${SEARCH_BASIS} Reviews from 593 listings, mostly dental and HVAC.`;

export type Finding = { count: string; title: string; detail: string };

export const MEASURED_FINDINGS: Finding[] = [
  {
    count: "405,000",
    title: "Google searches a month on the phrases we track, in the three metro areas we scan.",
    detail: "From monthly search data pulled in October and November 2026. Rounded, with some overlap between phrases.",
  },
  {
    count: "29%",
    title: "How often \"dentist\" and \"dentist near me\" gave the same top three.",
    detail: "In Houston, from the same spot at the same moment. \"ac repair\" and \"hvac repair\" matched 14% of the time, so one search can't tell you where you stand.",
  },
  {
    count: "529",
    title: "Reviews on the median top-three dental listing.",
    detail: "In HVAC it was 421, and a third of top-three spots went to companies under 230 reviews, against about 1 in 7 in dental. So we keep separate numbers for each kind of business.",
  },
];

export const MEASURED_FINDINGS_NOTE = `${SEARCH_BASIS} Each figure compares different listings at the time of the scan.`;

/** Claim bank A4, F8 and the "other counts" table. What we've gone through, for /about and the home page's strip. Says nothing about running ads. */
export const READ_COUNTS: { count: string; label: string }[] = [
  { count: "5,006", label: "Google listings checked" },
  { count: "766", label: "listings studied in detail" },
  { count: "403", label: "business websites reviewed" },
  { count: "159", label: "public ads reviewed" },
];

export const READ_BASIS =
  "From our own records on 5 November 2026. The listings and websites are mostly dental and HVAC, and we reviewed the websites from 14 September to 4 November 2026. The ads are public ads from 22 local businesses.";

export type Review = {
  quote: string;
  name: string;
  /** Optional. Leave it out when the client wants their business kept private. */
  business?: string;
  /** A file in public/, e.g. "reviews/name.jpg". The person's own photo, with their OK. Without it the card shows their initials. */
  photoFile?: string;
  stars: number;
  /** Where the original lives. It prints small on the card, as written. */
  source: string;
  /** Where the person's permission is on record. It never prints. */
  permission: string;
};

// Real reviews only, from real clients about work Devize did. An entry needs its source (where the original lives) and the person's permission to print their name and photo. FTC rule 16 CFR Part 465 bans fake reviews and testimonials.
// To add one, put an entry between the brackets below. Cards appear only when source and
// permission are both filled in. Shape:
//   { quote: "Their words.", name: "Full Name", stars: 5, photoFile: "reviews/name.jpg", source: "Email to Devize", permission: "Where their OK is on record" },
export const REVIEWS: Review[] = [];
// ---------------------------------------------------------------------------
// Fine print. All of it prints small in the footer, and the fuller versions are in
// Terms. A footer line works only if the body doesn't create the opposite impression
// (FTC small-business guidance), so it can't rescue a line above it.
// TODO(Blake): counsel words these before launch, the AI, recording and text lines most
// of all. "It's on every invoice" describes an invoice that doesn't exist yet, and is
// only true once paymentPathReady is true in src/lib/launch-gate.json. "We set those up
// first" is a commitment, and no HIPAA program is on file: dental and clinic work
// touching patient data can't start until there's a risk review, policies, training, a
// breach plan and signed agreements at every link.
// ---------------------------------------------------------------------------

// 1 Dec 2026 (Blake: "take it off"): the ad-fee and Google Business Profile lines left the
// site-wide footer, because the site no longer sells ads or listing work. They're in
// ADS_FINE_PRINT now, which prints only on the unlisted pages that still describe that work
// (/services/* and /sample-audit), with the link to Google's advertiser guide.
export const FINE_PRINT: string[] = [
  "Results aren't guaranteed.",
  "Healthcare and legal practices have extra privacy and advertising rules. We set those up first.",
  // 1 Dec 2026 (Blake): the same two commitments without the product names (AI Voice
  // Receptionist, Lead Nurture SMS), which the site no longer lists. Still for counsel (see above).
  "Any AI phone system we set up tells callers at the start that it's an AI system and that the call may be recorded.",
  "Any text messages we set up go only to people who opted in. Message and data rates may apply. Reply STOP to opt out.",
  "Nothing on this site is legal advice.",
  "Devize is independent and not connected to Google.",
];

/** The Google third-party notices, for the unlisted pages about ads and listing work only. */
export const ADS_FINE_PRINT: string[] = [
  // Google's third-party policy: a separate fee must be stated clearly, in writing before
  // the first purchase and on every invoice.
  "Ad spend is separate and paid directly to the platform. Our management fee is separate from what Google charges you. You get it in writing before your first purchase, and it's on every invoice.",
  // Google's Business Profile third-party policy: tell customers it's free, fee in writing
  // before managing, on invoices.
  "Google Business Profile is free to use. Our fee is for the work we do on it.",
];

// ---------------------------------------------------------------------------
// The people on /about (Blake, 2026-11-05: a section for Blake McGuire and for Conner
// McGuire). No invented facts: no years, titles, schools or past employers. Jaden McGuire
// is not on this page, per Blake's instruction. Refer to people by name in this copy. Never
// "team" or "I run every audit": the pipeline builds audits and a person presses Send.
// ---------------------------------------------------------------------------

export type Person = {
  name: string;
  initials: string;
  /**
   * Dropped into public/, this file replaces the small monogram with a full portrait, with
   * no code change (the check runs when the page is built). At least 800px wide and 4:5,
   * chest up, both on the same plain background in the same light. It's shown with rounded
   * corners.
   */
  photoFile: string;
  /** Under the name, small. */
  role: string;
  bio: string[];
};

export const PEOPLE: Person[] = [
  {
    // Blake, 5 Nov 2026: this bio is his own, with only typos and punctuation fixed. Keep as
    // written. *Asterisks* print as italics on /about.
    // "Owner" comes from Terms (sole proprietor). If you want people to call, the top bar
    // needs a public number. Today the only number on the site is in Terms and Privacy.
    // Bold pass 30 Nov 2026 (DRAFT, for Blake): rewritten at the brief's request, so this
    // replaces "keep as written" only once you approve it; your 5 Nov words are in git history.
    // Every fact is yours and unchanged: an entrepreneur before 21, real estate wholesaling, not
    // good at real estate, strength in systematizing the marketing, selling the leads to former
    // competitors, Devize born from that, 4 years. The last paragraph keeps your vision line
    // (*of service*) but no longer ends on leads, which the site no longer sells.
    name: "Blake McGuire",
    initials: "BM",
    photoFile: "blake.jpg",
    role: "Owner",
    bio: [
      "Blake has been an entrepreneur since before he was legally allowed to buy a beer. He started out in real estate wholesaling and came away with two lessons. First, he wasn't very good at real estate. Second, and more important, his real strength was systematizing the marketing.",
      "So he pivoted. He sold the leads his systems brought in to the people who had been his competitors, and that's how Devize was born.",
      "Four years later the company has evolved, and the vision hasn't: service-based businesses are made to be *of service*. That's hard to do when the owner is buried in the work. Devize builds the systems that carry it, so owners can get back to running the business.",
    ],
  },
  {
    // Blake, 5 Nov 2026: this role and bio are his, with only typos and punctuation fixed.
    // Keep as written. Conner should read this before it goes up.
    // Bold pass 30 Nov 2026 (DRAFT, for Blake, and for Conner to read): tightened at the brief's
    // request; the 5 Nov words are in git history. Facts unchanged: top sales representative at
    // Alliance HCM, then a business consultant for Alex Hormozi at Acquisition.com, where he
    // quickly rose to the top (Blake's claim, kept as he made it), and what he brought to Devize.
    name: "Conner Lienemann",
    initials: "CL",
    photoFile: "conner.jpg",
    role: "Strategic Advisor",
    bio: [
      "Conner was the top sales representative at Alliance HCM. Then he took his talents up a level, as a business consultant for Alex Hormozi at Acquisition.com, where he quickly rose to the top.",
      "He brought two things to Devize: what enterprise technical sales taught him, and what he learned about how the highest-level companies operate. Both shaped how Devize serves and delivers.",
    ],
  },
];

/** The site's structured data names the person who runs it. */
export const FOUNDER = { name: "Blake McGuire" } as const;

// DRAFT (5 Nov 2026), for Blake to confirm. It replaces "See it all before you pay anything.",
// which no longer held once no price printed on the site. How we work and the terms go on as
// links under it on /about. If someone asks about track record, the person answers straight:
// copy-research/copy_evidence.md, rule 12.
export const JUDGE_LINE = "See how we work and read the terms before you commit to anything.";

/**
 * The named offer (copy review, 30 Nov 2026): every call to action asks for it by name.
 * DRAFT: for Blake to confirm. It promises a free walkthrough that ends with the one step
 * we'd fix first, and a straight answer when there's nothing worth fixing, so both have to
 * be what the first call actually delivers. No length prints until one has been timed.
 */
// 1 Dec 2026 (Blake): the call is the "diagnostic mapping call", the fuller picture after the
// quiz, and in practice the sales call. Lower case: it's a description, and it reads in a sentence.
export const OFFER = {
  name: "diagnostic mapping call",
  cta: "Book a diagnostic mapping call",
  short: "Book a call",
} as const;

/**
 * The self-serve quiz at /bottleneck, the first step for most visitors (30 Nov 2026). `cta` is
 * Blake's wording (30 Nov 2026), in line with what the result gives (the constraint, the course of
 * attack and the order we'd go in) and with the engagement (Diagnose, then the roadmap). `short`
 * is the header button. 1 Dec 2026 (Blake): the quiz is the "Personalized AI Roadmap" everywhere,
 * the header button included (it was "Find your bottleneck"). The address stays /bottleneck so
 * links already out keep working.
 */
export const QUIZ = {
  href: "/bottleneck",
  cta: "Get your Personalized AI Roadmap in 3 minutes",
  short: "Get your Personalized AI Roadmap",
  /** The header button on a phone, where the full name doesn't fit beside the logo and menu. */
  phone: "Get your AI Roadmap",
} as const;

/**
 * Bold pass 30 Nov 2026 (DRAFT, for Blake): it no longer opens with "Get your Bottleneck Map",
 * because every place it prints already has that as the button or the heading beside it. It
 * says what the Map is (a free phone call, the real process) and what the owner walks away with.
 */
// 1 Dec 2026 (Blake): renamed, and it says plainly that it's where we talk about working together.
export const CONTACT_LINE =
  "The diagnostic mapping call is free. We walk through how work moves through your business, where AI would give back the most time, bring in more revenue or do better work, and what it would take. If it's a fit, we'll talk about working together.";

/**
 * Risk reversal, in the band before the form. DRAFT: for Blake to confirm.
 * Bold pass 30 Nov 2026 (DRAFT, for Blake): same promise, said harder, and the worst case named
 * (one call, no length printed, since none has been timed).
 */
export const NOTHING_TO_FIX = {
  head: "If AI won't pay for itself in your business, we'll tell you.",
  body: "The diagnostic mapping call is free. If we can't find a place where automation pays for itself, you get a straight answer, not a pitch. The worst case is one phone call and a clearer picture of where your week goes.",
} as const;

/**
 * Who you'd work with, cut down from PEOPLE for the home page. Only facts already in the
 * bios Blake wrote. DRAFT: for Blake (and Conner) to confirm.
 * Bold pass 30 Nov 2026 (DRAFT, for Blake): each line now says why that person matters to the
 * owner. Facts only from the bios: real estate wholesaling, systematizing the marketing, four
 * years, Alliance HCM, Acquisition.com, how the highest-level companies operate.
 */
export const PEOPLE_SHORT: { name: string; line: string }[] = [
  { name: "Blake McGuire", line: "Started in real estate wholesaling and found his real strength was systematizing the marketing, not doing the work by hand. Four years ago he built Devize on that strength." },
  { name: "Conner Lienemann", line: "Top sales rep at Alliance HCM, then a business consultant at Acquisition.com, Alex Hormozi's firm, learning how the highest-level companies operate. That's the standard he holds Devize to." },
];
