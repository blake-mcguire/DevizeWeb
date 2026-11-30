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

/** The one-line positioning, used in page metadata. */
export const POSITIONING =
  "We measure how work moves through your service business, show you where AI pays off and what to skip, and build the automation ourselves, so you can work on the business, not in it.";

// ---------------------------------------------------------------------------
// The thesis (Blake, 2026-11-30). The tailwinds behind the business. Every outside fact
// carries a source from THESIS_SOURCES, read on 2026-11-30.
//
// TODO(Blake): two attributions from your brief are kept off the site on purpose:
// - The e-commerce comparison is printed as our own view. The Kutcher remark on record
//   (Milken Global Conference, May 2023) is about AI and going out of business; no source
//   found has him making the e-commerce comparison.
// - "The next billion-dollar business will be a software company masquerading as a service
//   business" could not be traced to Alex Hormozi in any transcript or interview found.
//   THESIS_LINE below says the idea in our own words. Send the episode and timestamp and
//   it can go back up with his name on it.
// ---------------------------------------------------------------------------

export const THESIS_SOURCES = {
  ecommerce: { label: "U.S. Census Bureau: Quarterly Retail E-Commerce Sales, third quarter 2026 (released 19 November 2026)", url: "https://www.census.gov/retail/ecommerce.html" },
  ecommerce1999: { label: "FRED: E-Commerce Retail Sales as a Percent of Total Sales, from the fourth quarter of 1999", url: "https://fred.stlouisfed.org/series/ECOMPCTSA" },
  aiUse: { label: "U.S. Census Bureau, May 2026: AI use by businesses (Business Trends and Outlook Survey)", url: "https://www.census.gov/library/stories/2026/05/ai-use-businesses.html" },
  kutcher: { label: "Yahoo News: Ashton Kutcher says your company will probably be 'out of business' if you're 'sleeping' on AI (Milken Global Conference, May 2023)", url: "https://news.yahoo.com/ashton-kutcher-says-company-probably-135933579.html" },
  soundVentures: { label: "Fortune, May 2023: Ashton Kutcher's Sound Ventures launches a $240 million AI fund", url: "https://fortune.com/2023/05/03/ashton-kutcher-artificilal-intelligence-fund-sound-ventures-launch/" },
  mckinsey: { label: "McKinsey: The state of AI in 2026, On the road to ROI (survey of 1,719 participants, 4 May to 8 June 2026)", url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai" },
  yc: { label: "Y Combinator: Requests for Startups, Summer 2024 to Winter 2027 (choose the season at the top of the page)", url: "https://www.ycombinator.com/rfs" },
} as const;

/** Our own words for the idea in Blake's brief. Not attributed to anyone. */
export const THESIS_LINE = "The next great service company will run like a software company.";

/** The public numbers behind the e-commerce comparison. Each prints with its basis. */
export const ADOPTION_COUNTS: { count: string; label: string }[] = [
  { count: "1 in 5", label: "US businesses use AI today" },
  { count: "Only 37%", label: "of companies in McKinsey's 2026 survey say AI has added anything to profit" },
  { count: "6%", label: "say it has made a significant difference" },
];

/**
 * McKinsey's 2026 State of AI: nearly 9 in 10 respondents report regular AI use, 37%
 * attribute at least some EBIT impact to it, and about 6% (its "high performers")
 * attribute 5% or more of EBIT and call the impact significant. Read 30 Nov 2026.
 */
export const IMPACT_BASIS =
  "Profit: McKinsey's State of AI survey, 1,719 participants in 97 countries, 4 May to 8 June 2026. Nearly 9 in 10 used AI regularly; 37% attributed any EBIT impact to it, and about 6% a significant one.";

export const ADOPTION_BASIS =
  `AI use: U.S. Census Bureau Business Trends and Outlook Survey, 17% to 20% of businesses from December 2025 to May 2026. ${IMPACT_BASIS}`;

/** The e-commerce figures, now printed under What We Do's numbers. */
export const ECOMMERCE_BASIS =
  "E-commerce share: U.S. Census Bureau, seasonally adjusted, fourth quarter 1999 and third quarter 2026.";

/** The home page's numbers band (Blake, 30 Nov 2026: "skip the noise"). DRAFT. */
export const NOISE = {
  head: "Using AI is easy. Getting something back from it is not.",
  body: "There's no shortage of AI tools, demos and promises, and most of them won't pay for themselves in your business. We start from your business, not from the tool.",
} as const;

/**
 * The pain, in the owner's own week (copy review, 30 Nov 2026). Our reasoning about a
 * typical service business, not a claim about anyone. DRAFT: for Blake to confirm.
 */
export const PAIN = {
  eyebrow: "Sound familiar?",
  head: "Every new job means another hire.",
  items: [
    "The phone rings while everyone is on a job, and the caller tries the next name.",
    "Quotes get written at the kitchen table after the kids are in bed.",
    "Your best people spend half the day typing the same details into three systems.",
    "You've tried an AI tool or two. Nobody uses them now, and nobody can say what they paid back.",
  ],
  turn: "None of that is a people problem. It's how service businesses have always grown: more work, more people. That's the part AI changes, if it goes in the right place.",
} as const;

/** The first tailwind: our own reading of the e-commerce shift, with the Census numbers. */
export const ECOMMERCE_TAILWIND = {
  title: "E-commerce already showed us how this goes.",
  body: "Online sales went from under 1% of US retail in 1999 to 17.9% today. We'd bet most of the shops that called it a fad aren't around to argue the point. We think AI is the same kind of shift for service businesses, and it's early.",
} as const;

/**
 * The second tailwind: what investors are saying and funding (Blake, 30 Nov 2026: one group,
 * as a list). Quotes are word for word from the source. Kutcher co-founded Sound Ventures
 * and was a partner there when he said it; he isn't its CEO, and he has since left to start
 * a new firm, so the attribution is dated.
 */
export type InvestorQuote = { quote: string; who: string; role: string; when: string };

export const INVESTOR_QUOTES: InvestorQuote[] = [
  {
    quote: "If you're a company, and you're sleeping on this, you're probably going to be out of business.",
    who: "Ashton Kutcher",
    role: "Co-founder, Sound Ventures",
    when: "Milken Global Conference, May 2023",
  },
];

/**
 * Every Y Combinator Request for Startups about AI doing service work or a company scaling
 * without headcount, newest first. Read on ycombinator.com/rfs on 30 Nov 2026, season by
 * season back to Summer 2024. The `line` is our one-sentence summary, not YC's words.
 */
export type YcRequest = { season: string; title: string; author: string; line: string };

export const YC_REQUESTS: YcRequest[] = [
  { season: "Winter 2027", title: "The $15-an-Hour Expert", author: "Brad Flora", line: "AI that lets ordinary workers do work that used to need specialists." },
  { season: "Summer 2026", title: "AI-Native Service Companies", author: "Gustaf Alströmer", line: "Companies that don't sell software. They sell the service, and do the work." },
  { season: "Spring 2026", title: "AI-Native Agencies", author: "Aaron Epstein", line: "Agencies that grow without the old rule that more work means more people." },
  { season: "Fall 2025", title: "The First 10-Person, $100B Company", author: "Aaron Epstein", line: "Small teams using AI to scale with far fewer people." },
  { season: "Summer 2025", title: "Full-Stack AI Companies", author: "Jared Friedman", line: "Instead of selling AI to a law firm, start the firm and staff it with AI." },
  { season: "Spring 2025", title: "Vertical AI Agents", author: "Jared Friedman", line: "Software that automates real work, like an AI medical biller or phone support agent." },
  { season: "Summer 2024", title: "LLMs for Manual Back Office Processes", author: "Tom Blomfield", line: "Automating invoices, contracts and customer service requests." },
];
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

export const WHAT_WE_DO_HEADER =
  "We help service businesses do more work without hiring more people.";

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
 */
export const HOW_WE_DO_IT: { title: string; sub: string; body: string }[] = [
  {
    title: "Measure",
    sub: "Where every hour goes",
    body: "For two weeks, everyone on your team logs what they worked on in a quick daily check-in, and we pull the timestamps your tools already keep: calls, calendar, jobs, quotes and invoices. AI sorts it all into tasks, so you see the hours by person and by task, often for the first time.",
  },
  {
    title: "Map",
    sub: "Find the constraint",
    body: "We draw how a job moves from the first call to the final invoice and lay those hours over it. The constraint is where hours pile up and work waits. Often it's the owner, doing something nobody else does, like writing every quote or making the ads.",
  },
  {
    title: "Roadmap",
    sub: "Decide what's worth doing",
    body: "Every opportunity gets ranked on the hours it would free and what those hours are worth, against what it costs to build and run. You get a roadmap: what we'd do first, what comes after, and what to skip.",
  },
  {
    title: "Build",
    sub: "One step at a time",
    body: "We build one step, connect it to the tools you already use and train the people who'll use it. Each step starts with a number, the hours it takes today, and a target.",
  },
  {
    title: "Repeat",
    sub: "Then the next one",
    body: "The tracking keeps running. Once a step is live, we check the hours actually came down, and whatever now takes the most time becomes the next step on the roadmap.",
  },
];

/**
 * How the tracking works, for /what-we-do (Blake, 30 Nov 2026). DRAFT: for Blake to
 * confirm. Every line describes how we'd run it, so the two weeks, the daily check-in and
 * the "never" list all have to be true of the first engagement. The example is invented
 * and says so on the page.
 */
export const TIME_TRACKING = {
  eyebrow: "How we find the constraint",
  head: "We measure where the hours go before we automate anything.",
  intro: "Owners usually know something is slow. They rarely know how many hours it takes, or whose. So the first thing we build is a picture of the week.",
  parts: [
    { title: "What we track", body: "Hours by person and by task: answering calls, quoting, scheduling, paperwork, marketing, follow-up. Plus how long work waits between steps." },
    { title: "How we track it", body: "A daily check-in that takes a minute or two, and the timestamps already sitting in your phone system, calendar, job software and invoices. AI sorts both into the same list of tasks." },
    { title: "What we never do", body: "No screen recording and no keystroke logging. Your team knows what's measured and why, and you see the numbers by task and by role." },
  ],
  example: {
    caption: "An example of what the tracking shows: a six-person HVAC company. Invented for illustration, not a client.",
    rows: [
      { task: "Making ads and posts", who: "Owner", before: 8, after: 1 },
      { task: "Writing quotes", who: "Owner", before: 7, after: 7, next: true },
      { task: "Scheduling calls", who: "Office manager", before: 6, after: 6 },
      { task: "Job paperwork", who: "Technicians", before: 5, after: 5 },
    ],
    note: "Step one took the owner's ad work from 8 hours a week to 1. The tracking now shows quoting is where the owner's time goes, so that's the next step on the roadmap.",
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

export const FINE_PRINT: string[] = [
  "Results aren't guaranteed.",
  // Google's third-party policy: a separate fee must be stated clearly, in writing before
  // the first purchase and on every invoice.
  "Ad spend is separate and paid directly to the platform. Our management fee is separate from what Google charges you. You get it in writing before your first purchase, and it's on every invoice.",
  // Google's Business Profile third-party policy: tell customers it's free, fee in writing
  // before managing, on invoices.
  "Google Business Profile is free to use. Our fee is for the work we do on it.",
  "Healthcare and legal practices have extra privacy and advertising rules. We set those up first.",
  "The AI Voice Receptionist tells callers at the start that it's an AI system and that the call may be recorded.",
  "Lead Nurture SMS texts go only to people who opted in. Message and data rates may apply. Reply STOP to opt out.",
  "Nothing on this site is legal advice.",
  "Devize is independent and not connected to Google.",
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
    name: "Blake McGuire",
    initials: "BM",
    photoFile: "blake.jpg",
    role: "Owner",
    bio: [
      "Blake has been an entrepreneur since before he was legally allowed to buy a beer. Getting his feet wet in the real estate wholesaling space initially, he realized 2 things. The first, that he was not actually very good at real estate. The second, and more important, realization is that his strengths actually lay in the systematizing of the marketing efforts.",
      "From there he pivoted to selling the leads that he was so adept at getting to what were previously his competitors in the space, and thus Devize was born.",
      "4 years later, the company may have evolved but the vision never did: service-based businesses are made to be *of service*, and they deserve the best possible leads without the headache of getting them.",
    ],
  },
  {
    // Blake, 5 Nov 2026: this role and bio are his, with only typos and punctuation fixed.
    // Keep as written. Conner should read this before it goes up.
    name: "Conner Lienemann",
    initials: "CL",
    photoFile: "conner.jpg",
    role: "Strategic Advisor",
    bio: [
      "After being the top sales representative at Alliance HCM, Conner decided to take his talents to a higher level. He then transitioned to work for Alex Hormozi at Acquisition.com as a business consultant, where he quickly rose to the top.",
      "Conner took much of the knowledge learned from doing both enterprise technical sales, as well as what he learned about how the highest-level companies operate, to help mold the ideals we hold at Devize around service and delivery that got us to where we are today.",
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
export const OFFER = {
  name: "Bottleneck Map",
  cta: "Get your Bottleneck Map",
  short: "Get your map",
} as const;

/** The self-serve quiz at /bottleneck, the first step for most visitors (30 Nov 2026). */
export const QUIZ = {
  href: "/bottleneck",
  cta: "Find your bottleneck in 3 minutes",
  short: "Find your bottleneck",
} as const;

export const CONTACT_LINE =
  "Get your Bottleneck Map: a free walkthrough of how work moves through your business, ending with the one step we'd fix first and what it would take.";

/** Risk reversal, in the band before the form. DRAFT: for Blake to confirm. */
export const NOTHING_TO_FIX = {
  head: "If there's nothing worth fixing, we'll tell you.",
  body: "The Bottleneck Map is free. If we don't find a step where AI would pay for itself, you'll hear that from us, not a pitch.",
} as const;

/**
 * Who you'd work with, cut down from PEOPLE for the home page. Only facts already in the
 * bios Blake wrote. DRAFT: for Blake (and Conner) to confirm.
 */
export const PEOPLE_SHORT: { name: string; line: string }[] = [
  { name: "Blake McGuire", line: "Found early that his strength was building systems, not doing the work by hand. Devize builds those systems for service businesses." },
  { name: "Conner Lienemann", line: "Business consultant at Acquisition.com, Alex Hormozi's firm, after being the top sales rep at Alliance HCM." },
];
