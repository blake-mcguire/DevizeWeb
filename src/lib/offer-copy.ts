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
// 15 Dec 2026 (Blake): "at the end of the day we are AI Implementation Advisory and we do more
// than just the sprint... We are AI experts."
export const LABEL = "AI implementation advisory firm";

/**
 * The line under the logo: the footer, the site's metadata and the share image. 15 Dec 2026: the
 * audience of the mission (radar/mission.yaml: "Help small and mid-sized businesses become
 * AI-enabled companies by finding AI uses that add revenue or cut recurring overhead, then
 * building them"), in place of "service-based businesses". DRAFT: for Blake.
 */
export const TAGLINE = "AI implementation advisory for small and mid-sized businesses.";

/**
 * The one-line positioning, used in page metadata. 1 Dec 2026 (Blake): the promise is what
 * automation returns, in one of three ways: time back to the business, more revenue, or better
 * work than people can do by hand. Not "bottleneck" (his word: borrowed, not ours).
 */
// 15 Dec 2026 (Blake): the main pages present Devize as AI implementation advisors, and the AI
// Profit Sprint is where the funnel lands ("That can absolutely be the outcome of the funnel").
// DRAFT: for Blake.
// 15 Dec 2026, later (Blake: "all of the statements seem to lead to the AI profit Sprint"): the
// description says what we do, not which offer comes first. DRAFT: for Blake.
export const POSITIONING =
  "We find where AI actually pays in your business, build it into the systems your team already uses, and keep it running.";

/** The page description the home page, What We Do and the structured data share. */
export const SITE_DESCRIPTION = `Devize is an ${LABEL} for small and mid-sized businesses. ${POSITIONING}`;

/**
 * The home page's opening (15 Dec 2026, Blake: "the main site pages should play into the pain
 * that companies have felt while attempting to implement AI into their business and then present
 * us as the solution to those shortcomings. We are AI experts."). The headline is his original
 * tagline, back at his word ("I liked my initial tag line"); the subhead carries the pain and
 * the answer. Later on 15 Dec (Blake: too much P&L, and everything led to the Sprint) the subhead
 * names the four stories below it and the trust line is about us, not the Sprint. The subhead
 * and trust line are DRAFT: for Blake.
 */
export const HOME_HERO = {
  eyebrow: "AI implementation advisory",
  title: "Scale your service business",
  accent: "without adding headcount.",
  subhead: "AI was supposed to make that possible. Whether you're still curious, tried the tools, paid for advice or tried building it yourself, we're the AI implementation experts who find where it pays in your business, build it, and keep it running.",
  trust: "Strategy, build and upkeep from one team. Everything we build runs in your accounts, and you own it.",
} as const;

/**
 * The AI Profit Sprint page's opening: Blake's Sprint copy (10 Dec 2026, section 1), word for word.
 * On its own page the Sprint's audience line fits, so his eyebrow is back.
 */
export const SPRINT_HERO = {
  eyebrow: "For businesses doing $1M+ in revenue",
  title: "Cut your operating costs with AI.",
  accent: "Keep the savings.",
  subhead: "We go through your P&L, find the recurring costs AI can eliminate, and build the fix for you. Our fee is one month of the savings. Every month after that is yours.",
  trust: "No upfront fee. No new software for your team. If we don't save you money, you don't pay us.",
} as const;

/*
 * The AI Profit Sprint page, rebuilt 15 Dec 2026 on the order of a proven offer page (Blake: the
 * band and the goal, the video, one button, the owner's story, typical symptoms, the four systems,
 * the checklist, the proof and the cap, then the "no time" objection). The blocks below are ours,
 * in that order. DRAFT: for Blake. Nothing in them may claim a client or a result (the proof rule
 * above); the one experience line is SPRINT_PROOF's, which Blake confirmed is true.
 */

/** The offer's name, the small line at the top of the page. DRAFT: for Blake. */
export const SPRINT_NAME = "The AI Profit Sprint";

/**
 * The owner's story, told for them under the button: the idea of a proven offer page's story, in our
 * own sentences (no line of theirs, reworded or not). DRAFT: for Blake.
 */
export const SPRINT_STORY =
  "Your business made it past a million a year on good work and people who know what they're doing. Somewhere along the way the admin grew as fast as the revenue, and too much of it lands on you and your best people: the re-keying, the chasing, the reports rebuilt by hand every month. In the AI Profit Sprint we find the recurring costs AI can take out of your P&L, build the fix inside the systems you already use, and get paid only from the savings.";

/** Typical symptoms: the headline beside them, then what they mean underneath. DRAFT: for Blake. */
export const SPRINT_SYMPTOMS = {
  eyebrow: "Typical symptoms",
  head: "More business shouldn't mean more admin. Right now, it does.",
  items: [
    "Every new client or job means another hire, not more margin.",
    "You pay for software your team half uses, then copy data between it by hand.",
    "Your best people lose hours every week to admin a system could do.",
    "Busy season means late nights, every year, however many people you add.",
    "You pay outside services every month for routine work that follows a script.",
    "You've tried AI tools, and nothing on your P&L changed.",
  ],
  meaning:
    "All of them cost you money every month: payroll, software and outside services spent on routine work that grows with every client or job. The Sprint finds which of those costs AI can take out, builds the fix, and proves the savings before we invoice.",
} as const;

/**
 * The four systems every business runs on, each told as what it looks like from the owner's chair.
 * Professional firms first (Blake, 15 Dec 2026), in words a trade business reads as its own too.
 * DRAFT: for Blake.
 */
export const SPRINT_SYSTEMS = {
  eyebrow: "The four systems",
  head: "Four places your margin leaks.",
  line: "Each one shows up as cost in your P&L. The Sprint builds first where AI saves the most for the least effort.",
  systems: [
    { label: "Winning the work", story: "Leads arrive by phone, form and email, and someone types each one in by hand. Quotes, proposals and engagement letters get rebuilt from scratch. Follow-up happens when someone remembers." },
    { label: "Doing the work", story: "In the office, your team collects the same documents, re-keys the same data and builds the same reports every cycle. In the field, job notes, photos and parts lists get typed back in at the end of the day. Senior people spend review time on checks a system could run." },
    { label: "Getting paid", story: "Invoices go out late because someone has to move time or job data from one system to another. Someone else chases payment. Nobody is quite sure what every vendor and subscription costs." },
    { label: "Running the business", story: "Scheduling, onboarding, status updates and reports live in inboxes and spreadsheets. Software renews on its own. The work that keeps the business running takes hours nobody bills for." },
  ],
} as const;

/**
 * The proof and the cap. The experience line is Blake's (15 Dec 2026: "we have automated the
 * business processes in $50 million dollar per year software businesses (This is true)"); keep it
 * to what he said. The cap line is his too ("Capped at 3 a month on purpose so that we can make
 * sure your business gets the attention it needs"). SPRINT_LIMITED follows it on the page.
 * DRAFT: for Blake.
 */
export const SPRINT_PROOF = {
  head: "We've automated business processes inside software businesses doing $50 million a year.",
  body: "The AI Profit Sprint brings that experience to established businesses doing $1M or more.",
  cap: "Capped at 3 a month on purpose, so your business gets the attention it needs.",
} as const;

/**
 * The objection before the steps (Blake, 15 Dec 2026: an owner with no time for the Sprint is the
 * one it's for). The hour is SPRINT_FAQ's answer. Written to the reader, never as something past
 * clients said (the proof rule). DRAFT: for Blake.
 */
export const SPRINT_NO_TIME = {
  eyebrow: "“I don't have time for this right now.”",
  head: "Too busy for a Sprint? That's the reason to do one.",
  body: [
    "If your week is already full, it's because too much of the business still runs on people: you, your managers, your best staff. A quieter month won't fix that, because the quieter month never comes.",
    "The Sprint takes about an hour of your time across a few short calls, plus occasional approvals. We do the analysis, the build and the testing. What you get back is time to work on the business, not in it.",
  ],
} as const;

/**
 * The home page's stories (15 Dec 2026). Blake: people are "A. Curious about AI in their
 * business", "B. Have attempted to integrate AI using specific tools but it never really saw the
 * impact", "C. Have worked with someone in the past... exorbitant consulting fees to simply give
 * them advice and they still have to pay someone else to build it (Acceptable if they have a team
 * of developers)", "D. ...implement AI themselves... scope creep... spinning their wheels", told
 * "as telling stories to the business owners that they can resonate with". The fifth, the AI
 * person on staff, is ours (he said there are "several others"), and it sets up Manage.
 *
 * Written to the reader ("you"), never about a named person, so no story can read as a client
 * (the proof rule). Each `help` is how we work, from the facts already on the site, and none of
 * them sells the Sprint. `id` names each tab and its panel. DRAFT: for Blake.
 */
export const STORIES = {
  eyebrow: "Sound familiar?",
  head: "Which of these sounds like you?",
  intro: "Most businesses are in one of these places with AI. Find yours.",
  helpLabel: "How we help",
  items: [
    {
      id: "curious",
      label: "Curious, not sure where to start",
      hook: "You know AI matters. You just don't know where it fits.",
      story: [
        "You've seen the headlines and the demos. A competitor mentioned they're \"using AI now.\" Your inbox fills up with vendors promising to transform your business, and every one of them says something different.",
        "You'd like to do something about it. But you don't want to spend real money finding out what doesn't work, and nobody can tell you where AI would actually make a difference in a business like yours.",
      ],
      help: "We start with how your business really runs: where the money goes, where the hours go, and what slips through the cracks. Then we tell you plainly where AI would pay, where it wouldn't, and what to do first.",
    },
    {
      id: "tried-tools",
      label: "Tried the tools",
      hook: "You signed up for the tools. The business looks the same.",
      story: [
        "You got the team ChatGPT accounts. Maybe you added an AI note-taker, a writing assistant or a chatbot on the website. Some of it is genuinely handy: emails go out faster, and meeting notes write themselves.",
        "But when you look at the month's numbers, nothing moved. Costs are the same, the workload is the same, and the subscriptions are one more line on the card statement.",
      ],
      help: "We tie every AI project to a number before we build it: a cost that goes down, revenue that stops slipping away, or hours your team gets back. Then we measure it, so you can see exactly what it changed.",
    },
    {
      id: "paid-for-advice",
      label: "Paid for advice",
      hook: "You paid for a strategy. Then you had to pay someone else to build it.",
      story: [
        "You brought in a consultant. There were workshops, interviews, a polished deck full of opportunities, and a sizeable invoice. Then they left.",
        "The roadmap sat in a shared folder, because nobody on your team could build any of it, and the quotes to have it built cost almost as much as the advice. If you have developers on staff, a plan might be all you need. Most businesses don't.",
      ],
      help: "We give the advice and do the build. The same team that finds the opportunity builds it into the systems you already use, launches it, trains your people, and stays to keep it running.",
    },
    {
      id: "built-it-yourself",
      label: "Building it yourself",
      hook: "You decided to build it yourself. Three months later, you're still building.",
      story: [
        "You're the hands-on type, so you figured you'd set it up yourself. You watched the tutorials, connected a few apps and wrote prompts late at night. Every fix turned up two more things to handle.",
        "The simple automation now has exceptions, workarounds and a spreadsheet holding it together, and it breaks when someone changes a form. Add up the evenings, and you've spent more building it than it will ever save you.",
      ],
      help: "We scope it before we build it: what it has to do, what it doesn't, and what it's worth. Then we build it, test it against your real exceptions, and look after it, so you get your evenings back.",
    },
    {
      id: "ai-person",
      label: "The AI person on staff",
      hook: "One person on your team became \"the AI person.\" Now everything depends on them.",
      story: [
        "Someone on your team was good with this stuff, so AI became their side project, on top of their actual job. They built a few automations that mostly work. Nobody else knows how.",
        "When something breaks, it waits until they have time. And you've quietly started to wonder what happens if they leave.",
      ],
      help: "We build it properly, document it, and keep it running month to month, in your accounts, so it doesn't depend on anyone's spare time. And your team member gets their real job back.",
    },
  ],
  close: "Wherever you're starting from, we're the AI implementation experts who take it from idea to a system that runs, and keep it running.",
} as const;

/**
 * The home page's "What we do" (15 Dec 2026, Blake: keep the explanations, because a visitor who
 * has never heard of Devize needs them: "We need to make up for that lost good will with actual
 * explanations"). The three parts are ENGAGEMENT's, so the home page and What We Do say the same
 * thing; this intro says what Devize is first. DRAFT: for Blake.
 */
export const HOME_WHAT_WE_DO = {
  eyebrow: "What we do",
  head: "Diagnose. Implement. Manage.",
  intro: "Devize is an AI implementation advisory firm for small and mid-sized businesses. We find where AI will pay in your business, build it, and keep it running. All three come from the same team, so nothing gets lost between the advice and the build.",
} as const;

/**
 * Three ways in, for three kinds of visitor (Blake, 15 Dec 2026: "Yes, restructure", into a fit
 * call for the ready, the roadmap quiz for the curious, and the free reading for the rest). The
 * quiz's body is the line its own page and the hub boxes use. The third path's Resources link
 * shows only once Resources has a post or a guide (the header's rule). DRAFT: for Blake.
 */
export const PATHS = {
  eyebrow: "Start here",
  head: "Three ways to start. Pick the one that fits.",
  intro: "All three are free, and none of them commits you to anything.",
  ready: {
    when: "Ready to talk",
    title: "Book a 15-minute fit call.",
    body: "Tell us about your business and where AI has or hasn't worked for you. We'll tell you plainly whether we can help and where AI would pay first. No logins, no uploads, no pitch deck.",
    link: "What's in the AI Profit Sprint",
  },
  roadmap: {
    when: "Want a starting point",
    title: "Get your Personalized AI Roadmap.",
    body: "About three minutes of questions show where your business is held up, what it's costing you, and what we'd automate first.",
  },
  learn: {
    when: "Still exploring",
    title: "Learn first, on your own time.",
    body: "Find your industry and follow the work through a typical business, step by step, with what AI can take on at each one.",
    cta: "Find your industry",
    resources: "Browse the resources",
  },
} as const;

/**
 * The home page's questions (15 Dec 2026): about getting started, so they don't repeat What We
 * Do's (ADVISORY_FAQ) or the Sprint page's (SPRINT_FAQ). The Sprint answer is Blake's Sprint
 * copy; the fit answer is his "who it's for" (WHO_FOR). DRAFT: for Blake.
 */
export const START_FAQ: { q: string; a: string }[] = [
  { q: "Where do I start?", a: "Wherever you are. If you want a straight answer about your business, book a 15-minute fit call. If you want a starting point first, take the roadmap quiz. If you're still learning, start with your industry's page. All three are free." },
  { q: "What happens on the fit call?", a: "Fifteen minutes. You tell us about your business and where AI has or hasn't worked for you, and we tell you plainly whether we think we can help. No logins, no uploads, no pitch deck." },
  { q: "What is the AI Profit Sprint?", a: "Our first engagement. We go through your P&L, find the recurring costs AI can eliminate, and build the fix for you. There's no upfront fee: our fee is one month of the verified savings, and if we don't save you money, you don't pay us." },
  { q: "Is it only about cutting costs?", a: "No. The Sprint starts with costs because they're the fastest to prove. Your roadmap covers every place AI could pay, including revenue that slips away and hours your team gets back, and we build those too." },
  { q: "Is my business a fit?", a: "The AI Profit Sprint is built for established businesses: $1M or more in annual revenue, meaningful recurring costs for software, outside services or manual work, and an owner who wants proof before investing. If you're earlier than that, the roadmap quiz and the industry pages are the place to start." },
  { q: "What happens after the first build?", a: "We keep what we built running, keep measuring it, and take on the next item on your roadmap, month to month. Everything we build runs in your accounts, and you own it." },
];

/**
 * The home page's last step before the guarantee: the funnel lands on the Sprint (Blake, 15 Dec
 * 2026). The body is his Sprint subhead and the days are his section 4, cut down.
 */
export const SPRINT_TEASER = {
  eyebrow: "Where to start",
  head: "Start with the AI Profit Sprint.",
  body: "We go through your P&L, find the recurring costs AI can eliminate, and build the fix for you. Our fee is one month of the savings. Every month after that is yours.",
  timeline: [
    { when: "Day 1", what: "A 30-minute kickoff. You grant read-only access to your financial reports, or send a few exports." },
    { when: "Day 7", what: "Your Savings Briefing: what we found, ranked by savings and effort, and the build we recommend." },
    { when: "Day 14", what: "Your full AI roadmap and your AI-Enabled Company Scorecard." },
    { when: "Day 30", what: "Target go-live for your savings automation. Once the savings show up, we verify them with you and invoice one month." },
  ],
} as const;

/** How the Sprint works, from Blake's copy (section 4), word for word. His italic note is for him, not the page. */
export const SPRINT_STEPS = {
  head: "From P&L to proven savings in four steps",
  steps: [
    { label: "Step 1", title: "15-minute fit call.", body: "We confirm you're a fit. No logins, no file uploads." },
    { label: "Step 2", title: "Day 1 kickoff.", body: "A 30-minute call. You grant read-only access to your financial reports, or send a few exports. That's most of your involvement." },
    { label: "Step 3", title: "Day 7 Savings Briefing.", body: "We show you what we found in your numbers, ranked by savings and effort, and the savings build we recommend. You decide whether we build it." },
    { label: "Step 4", title: "Day 14 Roadmap Session.", body: "You get your full AI roadmap: every opportunity we found across your business, including the ones that save time rather than money, and your AI-Enabled Company Scorecard." },
  ],
  then: "Then: we build, test and launch your savings automation, targeting go-live by Day 30. Once the savings show up in your actual spend, we verify them with you and invoice one month. That's it.",
} as const;

/** Blake's section 8. "Rotate each quarter" is his note for the seasonal line. "3 a month" has to stay true. */
export const SPRINT_LIMITED = {
  head: "3 Sprints a month",
  body: "Every AI Profit Sprint is led personally by our founder, from the first P&L review to the final verification. That's why we take on only 3 new Sprints each month. When they're filled, the next opening is the following month.",
  seasonal: "Sprints that start in January deliver findings before Q1 budgets lock. Start 2027 with lower overhead.",
} as const;

/** Blake's section 9, word for word, for the Sprint page's close. */
export const SPRINT_CTA = {
  head: "Find out what AI can cut from your overhead",
  line: "Fifteen minutes. No logins, no uploads, no pitch deck. Just a straight answer on whether we think we can save you money.",
  button: "Book your fit call",
  under: "3 Sprints a month. No upfront fee. Keep the savings.",
} as const;

// The problem (Blake's Sprint copy, section 2) left the Sprint page on 15 Dec 2026, when the page took
// the owner's story and the typical symptoms (SPRINT_STORY, SPRINT_SYMPTOMS). Its text is in git history.

/** The Devize difference, from Blake's Sprint copy (section 3), word for word. On the Sprint page. */
export const DIFFERENCE = {
  eyebrow: "The Devize difference",
  head: "We start with your numbers. We get paid from your savings.",
  columns: [
    { title: "Profit first, not AI first.", body: "We read your P&L line by line before we suggest anything. Every recommendation is tied to a cost you're paying today or revenue you're losing today." },
    { title: "Done for you.", body: "We do the analysis, build the automation and hand it over working, inside the systems your team already uses. You approve decisions. We do the work." },
    { title: "Paid from results.", body: "We set a written baseline before we build. Once your costs actually drop, our fee is the first month of verified savings. You keep every dollar after that." },
    { title: "One month, not years.", body: "Most cost-reduction firms take a share of your savings for a year or more. We take one month. Everything after that stays in your business." },
  ],
  why: "Why we work this way: because if an automation's value doesn't show up in your P&L, an invoice from us shouldn't either.",
} as const;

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

/**
 * The line from Blake's brief, as our own. Never in quotation marks, never with a name. Not
 * printed since 15 Dec 2026: it sat in the "Sound familiar?" section, which became his Sprint
 * copy's problem section. Kept because it's his.
 */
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
// 15 Dec 2026: the body ends on AI built into how the business runs and seen in the numbers,
// instead of the calls and paperwork. The head is unchanged. DRAFT: for Blake.
export const NOISE = {
  head: "Plenty of people use AI. Few businesses run on it.",
  body: "Your people may already use AI to write an email or look something up faster. That makes one person quicker, and it rarely changes the business. The payoff comes when AI is built into how the business runs, and you can see it in your numbers. That's the work we do.",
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
// 15 Dec 2026: every kind of business the mission names, not only service businesses, and the
// first mover's edge is its costs. `body` (the cited figure) is unchanged. DRAFT: for Blake.
export const ECOMMERCE_TAILWIND = {
  title: "Retail already went through this. Every other business is next.",
  body: "Online sales went from under 1% of US retail in 1999 to 17.9% today.",
  next: "AI is that shift for small and mid-sized businesses, and it's early. Somebody in your market will be first to run on it: lower overhead, faster answers, more work without another hire. Every month you wait is another month you compete with that business on yesterday's costs.",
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
// 15 Dec 2026: the subhead says what kind of firm this is (Blake: "we are AI Implementation
// Advisory"). The title is Blake's and unchanged. DRAFT: for Blake.
export const WHAT_WE_DO_HERO = {
  title: "We diagnose how AI can best benefit your business, then implement and manage the systems.",
  subhead: "AI implementation advisory: the strategy, the build and the upkeep, from one team that measures everything in your numbers.",
} as const;

/**
 * The "What We Do" links in the header menu and the footer (30 Nov 2026): parts of the What We
 * Do page and the quiz, in place of the seven service pages, which are unlisted now. Add a
 * "Case studies" link (/what-we-do#case-studies) once the first one is in src/lib/case-studies.ts.
 */
export const WHAT_WE_DO_LINKS = [
  { href: "/what-we-do#engagement", label: "Diagnose, implement, manage" },
  { href: "/what-we-do#how-we-do-it", label: "How we do it" },
  // 15 Dec 2026: the flagship has its own page now.
  { href: "/ai-profit-sprint", label: "The AI Profit Sprint" },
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
// 14 Dec 2026 (Blake): the AI Profit Sprint is the flagship offer, and the continuity offer
// follows it, so the site stays broad ("we dont want to be too narrow"). The intro names the
// Sprint in the words of his website copy (10 Dec 2026); Manage is the continuity. DRAFT: for Blake.
// 15 Dec 2026: the engagement as advisory work, any build and not only the Sprint's; the intro
// names the Sprint as the first step, and Manage is the continuity offer. DRAFT: for Blake.
export const ENGAGEMENT = {
  eyebrow: "One engagement, start to finish",
  head: "Diagnose. Implement. Manage.",
  intro: "There's no menu of services. Every business's costs, systems and people are its own, so every engagement starts with your numbers and ends with AI running in your business, measured. The first step is our flagship, the AI Profit Sprint. After it, we stay on to run what we built and take on what's next.",
  parts: [
    {
      title: "Diagnose",
      body: "We learn how your business actually runs: your numbers, your systems and how work moves between your people. Then we rank every place AI could pay by what it returns, against confidence and effort. You get one clear recommendation, and a roadmap for everything after it.",
    },
    {
      title: "Implement",
      body: "We build it inside the systems your team already uses, test it, launch it and train your people on it. A written baseline comes first, so the result shows up in your numbers, not in a slide.",
    },
    {
      title: "Manage",
      body: "Once the first build pays, we keep it running, keep measuring, and take on the next item on your roadmap, whether it cuts a cost, brings revenue in or gives your team hours back. You're not the one babysitting it.",
    },
  ],
} as const;

// 15 Dec 2026: the method for any build, not only the Sprint's. DRAFT: for Blake.
export const HOW_WE_DO_IT_HEADING = "How we make AI pay.";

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
// 15 Dec 2026 (Blake: "we do more than just the sprint"): the five steps describe any build, in
// the facts of his Sprint copy (read-only access, ranked by savings, confidence and effort, a
// written baseline, you own it); the Sprint's own days are on its page. One short word each still,
// because they label the flywheel ring. DRAFT: for Blake.
export const HOW_WE_DO_IT: { title: string; sub: string; body: string }[] = [
  {
    title: "Audit",
    sub: "How your business really runs",
    body: "We learn how your business actually runs: where the money goes, where your team's hours go, and how work moves between people and systems. We work from read-only access, in accounts you control.",
  },
  {
    title: "Rank",
    sub: "What pays back, in order",
    body: "Every place AI could help gets ranked by what it would return, a cost cut, revenue kept or hours back, against confidence and effort. You get one clear recommendation, and a roadmap for what comes after it.",
  },
  {
    title: "Build",
    sub: "Done for you",
    body: "We build, test and launch it inside the systems your team already uses, and train the people who'll use it. You approve decisions. We do the work, and you own what we build.",
  },
  {
    title: "Verify",
    sub: "Proven in your numbers",
    body: "Every build starts with a written baseline. Once it's live, we measure the change in your actual spend, revenue or hours, line by line, so nobody has to take our word for it.",
  },
  {
    title: "Repeat",
    sub: "Then the next one",
    body: "We keep what we built running and improving, and take on the next item on your roadmap, so the business keeps becoming more AI-enabled.",
  },
];

/**
 * What the Sprint delivers, for /ai-profit-sprint#what-you-get, from Blake's copy (section 5), word for
 * word. It replaced the two weeks of time tracking on 15 Dec 2026 (that text is in git history).
 * The market values are kept here but don't print yet: his note says they reflect published rates
 * for the same work, and a value claim needs that basis on file before it goes up (FTC). Print
 * them, and the $54,000 total, once it is.
 */
export const WHAT_YOU_GET = {
  eyebrow: "The AI Profit Sprint",
  head: "Everything you get in the AI Profit Sprint",
  intro: "We do the work, so you don't have to. You pay nothing upfront.",
  core: [
    { title: "Secure, read-only access setup.", body: "We connect to your reports with read-only access, in accounts you control, so you don't have to hand over passwords or wonder where your data went.", value: "Included" },
    { title: "P&L Profit Leak Audit.", body: "We dig through 6 to 12 months of your P&L and vendor spend, so you don't have to guess where AI could pay off or hire a CFO to find out.", value: "$7,500" },
    { title: "Business Function Map.", body: "We map how work actually moves through your business from your reports and systems, so you don't have to write SOPs or sit through weeks of discovery interviews.", value: "$5,000" },
    { title: "Ranked AI Opportunity Register.", body: "We rank every opportunity by savings, confidence and effort, so you don't have to sort AI hype from what will actually pay back.", value: "$7,500" },
    { title: "Day 7 Savings Briefing.", body: "We hand you one clear recommendation with the numbers behind it, so you don't have to make a decision from a 60-page report.", value: "Included" },
    { title: "Done-for-you savings build.", body: "We automate the systems you already use, so you don't have to add another tool to your stack or retrain your team. We build, test and launch it, so you don't have to manage a developer. You own it.", value: "$10,000" },
  ],
  bonusesHead: "Plus these bonuses",
  bonuses: [
    { title: "Your Personalized AI Roadmap.", body: "We write the plan for what to automate next and in what order, so you don't have to work out an AI strategy on your own or pay a consultant to write one. Yours to keep.", value: "$15,000" },
    { title: "The Hidden Hours Report.", body: "We find the busywork draining your team's week and show the hours each fix gives back, so you don't have to hire just to keep up.", value: "$3,000" },
    { title: "AI-Enabled Company Scorecard.", body: "We score where you stand on AI, function by function, so you don't have to wonder whether you're falling behind your competitors.", value: "$2,000" },
    { title: "Savings Verification Report.", body: "We prove the savings line by line before we invoice, so you don't have to take our word for it.", value: "$1,500" },
    { title: "30 days of post-launch support.", body: "We fix anything that breaks for 30 days after launch, so you don't have to troubleshoot it yourself.", value: "$2,500" },
  ],
  fee: [
    { label: "Your upfront cost", value: "$0" },
    { label: "Our fee", value: "One month of verified savings, and only if we save you money." },
  ],
} as const;

/** Who the Sprint is for, from Blake's copy (section 7), word for word. */
export const WHO_FOR = {
  head: "Built for established businesses",
  yes: [
    "Your business does $1M or more in annual revenue.",
    "You pay meaningful recurring costs for software, outside services or manual work.",
    "You want to become an AI-enabled company, but you want proof before you invest.",
    "You can give us access to your financial reports (read-only is fine).",
  ],
  no: [
    "You're pre-revenue or still finding product-market fit.",
    "You want an AI experiment rather than a measurable result.",
    "You aren't the decision-maker and can't bring one to the calls.",
  ],
} as const;

/** Blake's FAQ for the Sprint (section 10), word for word. The Sprint page prints it, with FAQPage data. */
export const SPRINT_FAQ: { q: string; a: string }[] = [
  { q: "What does it cost?", a: "Nothing upfront. For recurring savings, our fee is the first month of verified net savings. You keep everything after that. If we don't save you money, you don't pay us." },
  { q: "What if you find a one-time recovery, like a billing error or a refund?", a: "For one-time recoveries, our fee is 30% of the verified net amount recovered. You keep 70%." },
  { q: "How do you verify the savings?", a: "Before we build, we agree a written baseline with you: what you spend today and how we'll measure the change. Once the savings show up in your actual spend, you get an itemized Savings Verification Report before any invoice." },
  { q: "Will my team need to learn new software?", a: "No. We build inside the systems your team already uses." },
  { q: "How much of my time does this take?", a: "About an hour across a few short calls, plus occasional approvals. We can work with your bookkeeper or ops lead for the details." },
  { q: "What access do you need?", a: "Read-only access to your financial reports, or a few exports. We never ask for passwords by email, and you control and can revoke every connection." },
  { q: "What if you don't find anything worth building?", a: "You don't pay, and you keep everything we delivered: findings, Hidden Hours Report, Scorecard and AI Roadmap." },
  { q: "Are there any other costs?", a: "If a solution needs third-party software, we show you the cost and you approve it before anything is spent. You pay for it directly." },
  { q: "Who owns what you build?", a: "You do. Everything runs in your accounts, under your control." },
  { q: "How long does it take?", a: "Savings findings on Day 7, your roadmap on Day 14, and a target go-live of Day 30 for the build. Results depend on your systems and approvals, and we'll be upfront about timing at every step." },
  { q: "Can you guarantee how much I'll save?", a: "No, and be wary of anyone who does. What we guarantee is this: if we don't save you money, you don't pay us." },
];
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

/** The one line under the home page's form, and under the closing strip on the industry pages. Same facts as COVERAGE, cut down. */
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
// 14 Dec 2026 (Blake's AI Profit Sprint website copy, 10 Dec 2026): the sales call is the
// 15-minute fit call now, the way into the Sprint (the flagship) and the continuity offer after it.
export const OFFER = {
  name: "15-minute fit call",
  cta: "Book a 15-minute fit call",
  short: "Book a fit call",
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
// 14 Dec 2026: the fit call, in Blake's Sprint copy (section 9). DRAFT: for Blake. His last line
// ends "whether we think we can save you money"; it's "help" here, because this line prints on
// every page and the site covers more than the Sprint (Blake: "we dont want to be too narrow").
export const CONTACT_LINE =
  "Fifteen minutes. No logins, no uploads, no pitch deck. Just a straight answer on whether we think we can help.";

/**
 * Risk reversal, in the band before the form. DRAFT: for Blake to confirm.
 * Bold pass 30 Nov 2026 (DRAFT, for Blake): same promise, said harder, and the worst case named
 * (one call, no length printed, since none has been timed).
 */
// 14 Dec 2026: the Keep-the-Savings Guarantee from Blake's Sprint copy (sections 1, 3 and 6), in
// place of "If AI won't pay for itself in your business, we'll tell you." It names the Sprint,
// because the guarantee is the flagship's. DRAFT: for Blake.
// 15 Dec 2026: Blake's section 6, word for word.
export const NOTHING_TO_FIX = {
  eyebrow: "The Keep-the-Savings Guarantee",
  head: "If we don't save you money, you don't pay us.",
  body: "No upfront fee. No retainer. No obligation to build anything we recommend. And if we can't find savings worth billing for, you still keep your findings, your Hidden Hours Report, your Scorecard and your full AI Roadmap.",
  close: "The only way you pay us is out of money we've already put back in your business.",
} as const;

/**
 * The home page's close and who leads the work, from Blake's copy (sections 8 and 9), word for
 * word. "3 Sprints a month" is a promise about capacity: it has to stay true while it prints.
 */
// 15 Dec 2026: the home page's close is about where AI will pay, not only overhead; the line
// under it is Blake's (section 9). DRAFT: for Blake.
export const FINAL_CTA = {
  head: "Find out where AI will pay in your business.",
  under: "3 Sprints a month. No upfront fee. Keep the savings.",
} as const;

// Ours, DRAFT for Blake. Later on 15 Dec 2026 the Sprint's founder line left the home page (it's on
// the Sprint page, in SPRINT_LIMITED).
export const FOUNDER_LED =
  "You work directly with the people who diagnose your business and build the systems, from the first conversation to the upkeep.";

/**
 * What We Do's questions (15 Dec 2026): about AI implementation in general, the pain first. The
 * ones Blake's Sprint FAQ already answers are his words (software, access, ownership); the rest
 * are reworked from the 30 Nov drafts (git history). The Sprint's own FAQ is on its page.
 * DRAFT: for Blake.
 */
export const ADVISORY_FAQ: { q: string; a: string }[] = [
  { q: "We've tried AI before. Why would this be different?", a: "Because we don't start from a tool. We start from your numbers: where the money and hours go, and which of them AI can actually change. Then we build for that, measure it against a written baseline, and keep it running. A tool picked from a demo has none of that." },
  { q: "Where would AI actually fit in my business?", a: "Wherever it can cut a recurring cost, bring revenue in or give your team hours back. The likely candidates are software you overpay for, outside services doing work an automation could do, and the copying, chasing and follow-up in between. Which comes first depends on what it would return in your business, which is why we start with your numbers." },
  { q: "Is this about replacing my staff?", a: "No. It's about not having to hire every time the work grows. We take the repetitive part of each job off your people: the retyping, the chasing, the copying between systems. The team you already have spends its day on the work that needs a person." },
  { q: "Why not automate everything at once?", a: "Because every build has to earn its place. We rank what's worth doing by what it returns against what it costs, then build one thing at a time and check each against the numbers before the next. Do it all at once and you pay for builds that return little, with no way to tell which ones worked." },
  { q: "Will my team need to learn new software?", a: "No. We build inside the systems your team already uses." },
  { q: "What access do you need?", a: "Read-only access to your financial reports, or a few exports. We never ask for passwords by email, and you control and can revoke every connection." },
  { q: "Who owns what you build?", a: "You do. Everything runs in your accounts, under your control." },
  { q: "How do we start?", a: "With a 15-minute fit call. If we think we can help, the first engagement is the AI Profit Sprint: we go through your P&L, find the recurring costs AI can eliminate and build the fix, and our fee is one month of the savings. If we don't save you money, you don't pay us." },
  { q: "What happens after the first build?", a: "We keep it running, keep measuring, and take on the next item on your roadmap, whether it cuts a cost, brings revenue in or gives your team hours back. It's month to month, and everything we built stays in your accounts." },
];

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
