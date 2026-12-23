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
 * 17 Dec 2026 (Blake, "Yes, put it back", after asking to "keep a service based focus"): service businesses again, as on the
 * live site, with the 15 Dec label. The share image (src/app/opengraph-image.tsx) prints the same words.
 */
export const TAGLINE = "AI implementation advisory for service businesses.";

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
// 17 Dec 2026 (Blake, "Yes, put it back", after asking to "keep a service based focus"): service businesses, like TAGLINE.
export const SITE_DESCRIPTION = `Devize is an ${LABEL} for service businesses. ${POSITIONING}`;

/**
 * The home page's opening (15 Dec 2026, Blake: "the main site pages should play into the pain
 * that companies have felt while attempting to implement AI into their business and then present
 * us as the solution to those shortcomings. We are AI experts."). The headline is his original
 * tagline, back at his word ("I liked my initial tag line"); the subhead carries the pain and
 * the answer. Later on 15 Dec (Blake: too much P&L, and everything led to the Sprint) the subhead
 * names the four stories below it and the trust line is about us, not the Sprint. The subhead
 * and trust line are DRAFT: for Blake.
 * 16 Dec 2026 (Blake): the old subhead "sucks" and "We're the AI Implementation Experts is stupid".
 * The headline is now his question ("the Tagline should probably be a question. Do you want to
 * Automate your business?", his capitals) and the bold line under it is his proof ("Work with the
 * team that has automated businesses doing over $50M+ in ARR", with "use the full phrase annual
 * recurring revenue"; "over" and "+" said the same thing, so only "+" stays). His old tagline
 * ("Scale your service business without adding headcount.") still names the site in the browser
 * tab (src/app/layout.tsx). `lead` says what we do: a copy agent's draft. DRAFT: for Blake.
 */
export const HOME_HERO = {
  eyebrow: "AI implementation advisory",
  title: "Do you want to",
  // Later on 16 Dec (Blake: "Lets steal their typing header animation and make it:", from the
  // clickfunnels.com hero): this line types itself out (src/components/typing-text.tsx) and cycles
  // through his four phrases (16 Dec, his latest list: "Automate your business, Free up your time,
  // Systematize Operations? Scale without constraint?"). His words, in sentence case like the rest of
  // the site, each ending in a question mark to finish "Do you want to ...?". "Constraint" is his own
  // word here, though an earlier note of his kept it off visitor-facing text.
  typed: ["Automate your business?", "Free up your time?", "Systematize operations?", "Scale without constraint?"],
  subhead: "Work with the team that has automated businesses doing $50M+ in annual recurring revenue.",
  lead: "We go through your numbers to find where AI will pay for itself. Then we build it into the tools you already use.",
  trust: "Strategy, build and upkeep from one team. Everything we build runs in your accounts, and you own it.",
} as const;

/*
 * 16 Dec 2026 (Blake): "none of the words here pass fifth grade reading level. We want the business
 * owners to understand the offer." Every block the Sprint page prints was rewritten in plain words
 * that day, his Sprint copy included, so the "word for word" notes below now mean his ideas in
 * plainer words. Plain swaps used throughout: P&L is "your books", revenue is "sales", recurring
 * is "monthly", verified is "proven", invoice is "bill", upfront is "up front". "Guarantee" stays: owners
 * know it from "money-back guarantee". DRAFT: for Blake.
 */

/**
 * The AI Profit Sprint page's opening: Blake's Sprint copy (10 Dec 2026, section 1).
 * On its own page the Sprint's audience line fits, so his eyebrow is back.
 */
export const SPRINT_HERO = {
  // 16 Dec 2026 (Blake): the bar is $500K ("For Businesses Doing $500K or more in annual reccuring
  // revenue", his capitals; spelling fixed). The story, the proof, who it's for and START_FAQ say the same.
  // 17 Dec 2026 (blind review, at Blake's word: "make the other changes they suggested"): sentence case, the site's one label style, since
  // "For Businesses Doing" read as unpolished. Only the capitals changed.
  eyebrow: "For businesses doing $500K or more in annual recurring revenue",
  title: "Cut your costs with AI.",
  accent: "Keep the savings.",
  subhead: "We go through your books, find the monthly costs AI can cut, and build the fix for you. Our fee is one month of what you save. Every month after that is yours.",
  trust: "No fee up front. No new software to learn. If we don't save you money, you don't pay us.",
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
 * own sentences (no line of theirs, reworded or not). 17 Dec 2026 (blind review, at Blake's word: "make the other changes they suggested"): cut to the story itself; the
 * rest repeated the hero's promise and the signs below it (in git history). DRAFT: for Blake.
 */
export const SPRINT_STORY =
  "Your business grew past $500K in annual recurring revenue. You got there with good work and good people. But as sales grew, the busywork grew too, and too much of it lands on you and your best people.";

/** Typical symptoms (Blake's section; "Common signs" in plain words): the headline beside them, then his paragraph. DRAFT: for Blake. */
export const SPRINT_SYMPTOMS = {
  eyebrow: "Common signs",
  head: "More customers shouldn't mean more busywork. Right now, it does.",
  items: [
    "Each new customer means hiring one more person, not more profit.",
    "You pay for software your team barely uses. Then they copy data from one program to the next by hand.",
    // 17 Dec 2026 (blind review, at Blake's word: "make the other changes they suggested"): six signs became four. "Your best people lose hours each
    // week..." and "Every busy season means late nights..." came off (in git history).
    "You pay outside companies every month for simple work that's the same every time.",
    "You've tried AI tools, and your profit didn't change.",
  ],
  /**
   * Printed in bold under the list, alone since Blake took out the paragraph above it ("Each of these
   * costs you money every month...", in git history) on 16 Dec 2026. Blake's paragraph (16 Dec
   * 2026), tightened that day at his request ("run it through a copy agent to try and minimize text while still getting the point across that
   * business owners no longer need to be a slave to their business in order to keep margins in
   * check"). He then picked the runner-up and kept his own tagline as its ending ("Keep the tagline
   * of so you can work on the business rather than in it"), knowing SPRINT_NO_TIME ends on the same
   * idea. His original, as he wrote it:
   * "And that is just the reality of running a business, you scale by adding headcount with each new
   * stage of growth accompanied by more people to manage and more softwares and tools that are
   * supposed to help you streamline the business. Or at least, it was until recently. With the Advent
   * of AI we are able to find new bespoke ways to reduce you and your teams workload while
   * simultaneously cutting overhead, so you can focus on working on your business and not in it."
   */
  reality:
    "That's just the reality of running a business: growth means more people to manage, more software and more of your own hours, all to protect your profit. Or at least, it was until recently. Now AI can lighten that load, so you can work on the business rather than in it.",
} as const;

/**
 * The four systems every business runs on, each told as what it looks like from the owner's chair.
 * Professional firms first (Blake, 15 Dec 2026), in words a trade business reads as its own too.
 * Each story stays within three lines on a laptop, so all four cards fit on one screen (Blake, 16 Dec
 * 2026); "Doing the work" was cut to fit that day. 17 Dec 2026 (blind review, at Blake's word: "make the other changes they suggested"): the problem was told four times
 * before the Sprint came in, so each story is one line now, and each card ends on one example of a fix, the kind the
 * roadmap's shortlist shows (src/lib/sprint-timeline.ts). The longer stories are in git history. DRAFT: for Blake.
 */
export const SPRINT_SYSTEMS = {
  eyebrow: "The four systems",
  head: "Four places your profit leaks out.",
  line: "The Sprint starts where AI can save you the most for the least work.",
  systems: [
    { label: "Winning the work", story: "Calls, web forms and emails get typed in by hand, and every quote is written from scratch.", fix: "Same-day quotes" },
    { label: "Doing the work", story: "Your team types the same data again and again and builds the same reports by hand.", fix: "Cut scheduling overtime" },
    { label: "Getting paid", story: "Bills go out late because job details get copied by hand, and someone has to chase late payments.", fix: "Collect late payments" },
    { label: "Running the business", story: "Schedules and reports live in spreadsheets, and software you barely use keeps charging you.", fix: "Cancel software nobody uses" },
  ],
} as const;

/**
 * The "runs on its own" animation beside the four systems (design plan, 16 Dec 2026; storyboarded
 * in Hera the same day and approved by Blake: "Now build the runs-on-its-own animation using the
 * brand kit. it should also seamlessly lay onto the page"). One example client request runs from
 * first contact to a paid bill with no one typing, one branch per system, so each step lines up
 * with one card. The branch labels come from SPRINT_SYSTEMS, so the two never drift apart. The
 * steps are an invented example. It carried an "Example" tag until Blake asked for the Example and
 * Sample labels to come off (16 Dec 2026); screen readers still hear that it is an example (srIntro).
 * DRAFT: for Blake.
 */
export const RUNS_ON_ITS_OWN = {
  start: "Every step typed in by hand",
  events: [
    ["New client form, 8:42 pm", "Added to client list", "Contract sent to sign"],
    ["Papers asked for", "Reminder sent", "Filed in the right folder"],
    ["Bill sent", "Paid"],
    ["Today: 1 new client, 1 contract signed, 1 bill paid. Nothing typed."],
  ],
  caption: "Runs on its own, in the tools you already use.",
  srIntro: "An example of one new client request running through a business with no one typing it in.",
  play: "Play",
  pause: "Pause",
} as const;

/**
 * How many new Sprints we take each month. It is a promise about capacity: it has to stay true while it prints.
 * Blake capped it at 3 ("Capped at 3 a month on purpose") and raised it to 5 on 17 Dec 2026 ("Also lets up the
 * available monthly seats to 5."). Every line below that names the cap, and the large cap number on the Sprint page
 * (CapNumber), read it from here.
 */
export const SPRINT_CAP = 5;

/**
 * The proof and the cap. The experience line is Blake's (15 Dec 2026: "we have automated the
 * business processes in $50 million dollar per year software businesses (This is true)"); keep it
 * to what he said. On 16 Dec 2026 he replaced the headline with his own words, printed as he
 * wrote them (only the capital letters fixed), even though "ARR" and "implement" read above
 * fifth grade: "Using the same systems we have used to Identify and implement automation
 * potential inside $50 Million ARR businesses." The body finishes that thought. Later that day he
 * asked for "the full phrase annual recurring revenue" in place of ARR. The cap line is
 * his own words of 17 Dec 2026, printed as he wrote them (only "Sprint" capitalised and a full stop added), after
 * one large SPRINT_CAP on the page: "5 -- Monthly sprint slots a month, so that your business gets the proper
 * attention it deserves". So the number is the picture beside it, not part of the line. 17 Dec 2026 (blind review, at Blake's word: "make the other changes they suggested"): all
 * three reviewers read "Monthly Sprint slots a month" as a typo, so "Monthly" came off; the rest is his. SPRINT_LIMITED
 * follows it on the page. DRAFT: for Blake.
 */
export const SPRINT_PROOF = {
  head: "Using the same systems we have used to identify and implement automation potential inside businesses doing $50 million in annual recurring revenue.",
  body: "Now we bring them to businesses like yours, doing $500K or more in annual recurring revenue.",
  cap: "Sprint slots a month, so that your business gets the proper attention it deserves.",
} as const;

/**
 * The faces beside the proof line (design plan, 16 Dec 2026: the founders are the proof, so the
 * $50M line sits beside both of them, and "Our founder runs every Sprint", from SPRINT_LIMITED, sits
 * by Blake). Names and roles come from PEOPLE. The plan reads the $50M line as a team line; if that
 * work was one founder's alone, it moves beside that face. The cap under it is one large
 * SPRINT_CAP beside Blake's line (CapNumber on the Sprint page): a limit, never a live count of open spots.
 * DRAFT: for Blake.
 */
// Review, 16 Dec 2026: the label promises no one's day-to-day role ("Who you'll work with" would promise
// Conner on every Sprint, and the page says only that the founder runs them), and the large cap number
// states a limit, not open spots. TODO(Blake): does Conner work on Sprints? If so, one true line under his role
// can say what he does, and the label can go back to "Who you'll work with". And is the $50M work a team
// line, as your home line ("Work with the team that has automated...") says? If it was yours alone, it
// moves beside your face only.
// 23 Dec 2026 (Blake: "Remove the whos behind the sprint section for now"): this block, with SPRINT_PROOF.head
// and .body and the faces, is off the Sprint page for now. The copy stays here for when it comes back.
export const SPRINT_FOUNDERS = {
  eyebrow: "Who's behind the Sprint",
  runsEvery: "Runs every Sprint",
} as const;

/**
 * The "no time" objection, after the Sprint step by step (Blake, 15 Dec 2026: an owner with no time
 * for the Sprint is the one it's for). The time is SPRINT_FAQ's answer and the roadmap's total
 * (SPRINT_TIMELINE.totals): 17 Dec 2026 (blind review, at Blake's word: "make the other changes they suggested"), "about an hour" became "about 4 hours" here and in the
 * FAQ, the step times added up, since the page said both. Written to the reader, never as something past
 * clients said (the proof rule). DRAFT: for Blake.
 */
export const SPRINT_NO_TIME = {
  eyebrow: "“I don't have time for this right now.”",
  head: "Too busy for a Sprint? That's the reason to do one.",
  body: [
    "If your week is already full, it's because too much of your business still runs on people: you, your managers and your best staff. Waiting for a slow month won't fix that. The slow month never comes.",
    "The Sprint takes about 4 hours of your time across a few short calls, plus a yes or no from you now and then. We do the digging, the building and the testing. What you get back is time to work on your business, not in it.",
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
  // 16 Dec 2026: Blake's words, in place of "we're the AI implementation experts who take it from
  // idea to a system that runs, and keep it running" (only a doubled space taken out).
  close: "Wherever you're starting from, if you are looking to turn an idea or process into a system that runs without you, we have something to offer.",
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
  // 17 Dec 2026 (Blake, "Yes, change both"): service businesses, like the site's line.
  intro: "Devize is an AI implementation advisory firm for service businesses. We find where AI will pay in your business, build it, and keep it running. All three come from the same team, so nothing gets lost between the advice and the build.",
} as const;

/**
 * Three ways in, for three kinds of visitor (Blake, 15 Dec 2026: "Yes, restructure", into a fit
 * call for the ready, the quiz (now the AI Readiness Assessment) for the curious, and the free reading for the rest). The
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
  },
  roadmap: {
    when: "Want a starting point",
    title: "Get your AI Readiness Assessment.",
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
  { q: "Where do I start?", a: "Wherever you are. If you want a straight answer about your business, book a 15-minute fit call. If you want a starting point first, take the AI Readiness Assessment. If you're still learning, start with your industry's page. All three are free." },
  { q: "What happens on the fit call?", a: "Fifteen minutes. You tell us about your business and where AI has or hasn't worked for you, and we tell you plainly whether we think we can help. No logins, no uploads, no pitch deck." },
  { q: "What is the AI Profit Sprint?", a: "Our first engagement. We go through your P&L, find the recurring costs AI can eliminate, and build the fix for you. There's no upfront fee: our fee is one month of the verified savings, and if we don't save you money, you don't pay us." },
  { q: "Is it only about cutting costs?", a: "No. The Sprint starts with costs because they're the fastest to prove. Your roadmap covers every place AI could pay, including revenue that slips away and hours your team gets back, and we build those too." },
  { q: "Is my business a fit?", a: "The AI Profit Sprint is built for established businesses: $500K or more in annual recurring revenue, meaningful recurring costs for software, outside services or manual work, and an owner who wants proof before investing. If you're earlier than that, the AI Readiness Assessment and the industry pages are the place to start." },
  { q: "What happens after the first build?", a: "We keep what we built running, keep measuring it, and take on the next item on your roadmap, month to month. Everything we build runs in your accounts, and you own it." },
];

/**
 * The home page's last step before the guarantee: the funnel lands on the Sprint (Blake, 15 Dec
 * 2026). The body is his Sprint subhead. The days follow his sprint timeline spec (16 Dec 2026, the
 * roadmap on the Sprint page, src/lib/sprint-timeline.ts), cut down. DRAFT: for Blake.
 */
export const SPRINT_TEASER = {
  eyebrow: "Where to start",
  head: "Start with the AI Profit Sprint.",
  body: "We go through your books, find the monthly costs AI can cut, and build the fix for you. Our fee is one month of what you save. Every month after that is yours.",
  timeline: [
    { when: "Day 1", what: "A 45-minute kickoff call where we map your business: your systems, people and vendors. Then one person on your team sends us a few documents." },
    { when: "Day 7", what: "Your Shortlist Review: a scored list of ideas, found from your documents. You give a simple yes or no to each one, or stop here and keep the list." },
    { when: "Day 14", what: "Your full AI Roadmap, your AI Scorecard and a build proposal. You decide whether we build." },
    { when: "Day 30", what: "We aim to have your fix built, tested and running. Once the savings show up, we check them with you and bill you for one month of those savings." },
  ],
} as const;

// How the Sprint works (Blake's copy, section 4, as four steps) left the Sprint page on 16 Dec 2026 for the
// roadmap built from his sprint timeline spec (src/lib/sprint-timeline.ts). Its text is in git history.

/** Blake's section 8. "Rotate each quarter" is his note for the seasonal line. The cap is SPRINT_CAP, and has to stay true. */
export const SPRINT_LIMITED = {
  head: `${SPRINT_CAP} Sprints a month`,
  body: `Our founder runs every Sprint, from the first look at your books to the last check on your savings. That's why we take only ${SPRINT_CAP} new Sprints each month. When they fill up, the next spot opens the month after.`,
  seasonal: "Start in January, and you'll see what we find before your first-quarter budget is locked in. Start 2027 spending less.",
} as const;

/**
 * Blake's section 9, in plain words, for the Sprint page's close. 17 Dec 2026 (blind review, at Blake's word: "make the other changes they suggested"): the button says how
 * long the call is (it said so only at the foot of the page), and `short` is the header's button on the Sprint page.
 */
export const SPRINT_CTA = {
  head: "Find out what AI can cut from your costs",
  line: "Fifteen minutes. No logins, no uploads, no slides. Just a straight answer on whether we think we can save you money.",
  button: "Book your 15-minute fit call",
  short: "Book your fit call",
  /** The header's button on a phone, on one line beside the logo and the menu. */
  phone: "Book a call",
  /** The booking box at the foot of the Sprint page, where every call button on that page and its header go. */
  href: "/ai-profit-sprint#book",
  under: `${SPRINT_CAP} Sprints a month. No fee up front. Keep the savings.`,
} as const;

// The problem (Blake's Sprint copy, section 2) left the Sprint page on 15 Dec 2026, when the page took
// the owner's story and the typical symptoms (SPRINT_STORY, SPRINT_SYMPTOMS). Its text is in git history.

// The Devize difference (Blake's Sprint copy, section 3) left the Sprint page on 17 Dec 2026 (blind review, at
// Blake's word): three of its four columns said again what the page already says. Its one new idea, "One month, not
// years", is WHAT_YOU_GET.compare, in the price box. Its text is in git history.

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

// ECOMMERCE_TAILWIND (the home page's "Why now": retail's move online, then AI as the same shift) came
// off on 16 Dec 2026 (Blake: "Remove the why now section entirely"). Its text is in git history.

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
  { href: "/bottleneck", label: "Get your AI Readiness Assessment" },
];

/**
 * The one engagement, in three parts (Blake, 30 Nov 2026). The five steps in HOW_WE_DO_IT are
 * how each part is done: Diagnose is Measure, Map and Roadmap; Implement is Build; Manage is
 * Repeat, plus running what we built. DRAFT: for Blake to confirm.
 * Bold pass 30 Nov 2026 (DRAFT, for Blake): the intro says why there's no menu in one line and
 * that we don't leave after the build; each part now ends on what it means for the owner.
 * 1 Dec 2026 (Blake): "No two businesses are the same, however they do have commonalities." And
 * the ladder in, each with one name: the free AI Readiness Assessment (the three-minute quiz, a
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
 * free quiz (the AI Readiness Assessment, once the Personalized AI Roadmap), which is built on quiz answers.
 */
// 15 Dec 2026 (Blake: "we do more than just the sprint"): the five steps describe any build, in
// the facts of his Sprint copy (documents first, ranked by savings, confidence and effort, a
// written baseline, you own it); the Sprint's own days are on its page. One short word each still,
// because they label the flywheel ring. 17 Dec 2026, at Blake's word ("Yes, reword it"): Audit no
// longer says "We work from read-only access, in accounts you control." It follows his process and
// the "Safe, limited access." item in WHAT_YOU_GET (documents first, then your admin lets us into
// just the systems involved). DRAFT: for Blake.
export const HOW_WE_DO_IT: { title: string; sub: string; body: string }[] = [
  {
    title: "Audit",
    sub: "How your business really runs",
    body: "We learn how your business actually runs: where the money goes, where your team's hours go, and how work moves between people and systems. It starts with the documents one person on your team sends. Later, your admin lets us into just the systems your approved ideas need, and can remove us at any time.",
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
 * What the Sprint gives the owner, for /ai-profit-sprint#what-you-get. Rebuilt 17 Dec 2026 at Blake's word: "This
 * whole section needs a rework, each bullet point here should add to the value equation."; "It should also you read
 * as pamphlet with smaller text and one line, Having 2 side by side checkboxes visually devalues each value
 * proposition."; "This also isnt stuff you get it reads more like steps take a note out of the acquisition.com
 * playbook"; "Those are GAINS for the customer." So each line is a gain the owner walks away with (what they'll know,
 * decide or keep), one sentence that fits one row of the sheet, and each raises the offer's value one way: a bigger
 * result, more certainty, sooner, or less work for them (noted above each line). That page lent the pattern only,
 * none of its words. The deliverables' names (Work Map, Profit Leak Check and the rest) stay on the roadmap's "What
 * you get" (src/lib/sprint-timeline.ts) and in the FAQ; the old items are in git history. 17 Dec 2026 (blind review, at Blake's word: "make the other changes they suggested"):
 * ten lines became seven. The Day 7 yes or no was a step, not a gain; "every month after the first is yours" is the
 * fee at the foot of the sheet; and the founder line is the cap section's. DRAFT: for Blake.
 */
export const WHAT_YOU_GET = {
  eyebrow: "The AI Profit Sprint",
  head: "What you'll know and what you'll keep",
  gains: [
    // bigger result, more certain
    "Which monthly costs AI can cut, and what each is worth, from 6 to 12 months of your own books.",
    // more certain, less work
    "How sure we are each idea will work, so you can skip the long shots before anything is built.",
    // bigger result
    "How many hours each fix gives back to your team, so you know before you hire just to keep up.",
    // bigger result, sooner
    "How well each part of your business uses AI and what to fix next, in order, yours by Day 14.",
    // bigger result, sooner, less work (Day 30 is an aim, as in the FAQ)
    "A fix you own that we aim to turn on by Day 30, built to cut a monthly cost.",
    // more certain, less work
    "Help for 30 days after launch, so if anything breaks in that time, we fix it, not your team.",
    // more certain, less work
    "Proof of every saving, line by line, before any bill, so you never pay us on a promise.",
  ],
  fee: [
    { label: "What you pay up front", value: "$0" },
    { label: "Our fee", value: "One month of proven savings, and only if we save you money." },
  ],
  // The Devize difference's "One month, not years", and the money terms that were only in the FAQ (SPRINT_FAQ says
  // the same). Both from the blind review, 17 Dec 2026.
  compare: "Most companies that cut costs for you take a share of the savings for a year or more. We take one month.",
  terms: "A saving is a cost you stop paying, counted after any new costs the fix adds. If we get back money a vendor owes you, like a refund, our fee is 30% of what you really get back, after any costs of getting it. If a fix needs software from another company, you see the price first and pay that company yourself.",
} as const;

/**
 * The Sprint's deliverables, by the names the roadmap uses, with the market values from Blake's copy (section 5).
 * They don't print: his note says they reflect published rates for the same work, and a value claim needs that
 * basis on file before it goes up (FTC). Print them, and the $54,000 total, once it is. Until 17 Dec 2026 they
 * were the items of the "What you get" list, which now lists gains (WHAT_YOU_GET).
 */
export const SPRINT_ASSETS: readonly { name: string; value: string }[] = [
  { name: "Work Map", value: "$5,000" },
  { name: "Profit Leak Check", value: "$7,500" },
  { name: "Ranked List of AI Fixes", value: "$7,500" },
  { name: "A savings fix, built for you", value: "$10,000" },
  { name: "Your AI Roadmap", value: "$15,000" },
  { name: "The Hidden Hours Report", value: "$3,000" },
  { name: "Your AI Scorecard", value: "$2,000" },
  { name: "Savings Proof Report", value: "$1,500" },
  { name: "30 days of help after launch", value: "$2,500" },
];

/**
 * The pictures beside the gains (Blake, 17 Dec 2026: "To its right should be a section with fake little repoort icons
 * that are representative of what is to be produced. As well as that should be PNL's with line items scratched out
 * and cumulative savings total Similar icons to how it was done on the keep the savings garauntee section."). The
 * reports are the roadmap's, by its names (SPRINT_ASSETS, plus the Day 14 build proposal), in the order they come.
 * The books are a picture, not a forecast: no business and no amounts (blank bars stand in for them, as on the
 * roadmap's savings picture), the costs crossed out are the kinds the page names (overtime, and outside help for
 * simple repeat work), and the ones left are costs this one fix doesn't cut. Review, 17 Dec 2026: a Sprint builds one fix, so
 * two lines are struck, the two one fix can cut (the repeat work it takes back from outside help, and the overtime
 * that work caused), not three. Software stays: the fix is built inside the software you already pay for, and the
 * page promises no new software. DRAFT: for Blake.
 */
// TODO(Blake): is one fix cutting two lines true to how you'd pitch it? If not, strike Overtime alone (`cut: false`
// on Outside data entry, and "one cost crossed out" in `said`).
export const WHAT_YOU_GET_PICTURES = {
  reportsHead: "The reports you get",
  reports: [
    // 17 Dec 2026 (blind review, at Blake's word: "make the other changes they suggested"): eight names nobody had explained yet were clutter, so four
    // stand for the whole set, one from each stage, in the order they come (the rest are in git history).
    { name: "Ranked List of AI Fixes", icon: "ranked" },
    { name: "AI Roadmap", icon: "roadmap" },
    { name: "Hidden Hours Report", icon: "hours" },
    { name: "Savings Proof Report", icon: "proof" },
  ],
  booksHead: "Your books, month by month",
  book: { title: "Profit and loss", month: "Month 3", behind: ["Month 1", "Month 2"] },
  rows: [
    { label: "Payroll", cut: false },
    { label: "Overtime", cut: true },
    { label: "Rent", cut: false },
    { label: "Software subscriptions", cut: false },
    { label: "Outside data entry", cut: true },
  ],
  total: { label: "Savings so far", fee: "Month 1: our fee", yours: "After that: yours" },
  note: "Illustration only, not a forecast.",
  said: "A profit and loss report with two costs crossed out, and the savings adding up month by month. The first month of savings is our fee, and every month after that is yours.",
} as const;

/** Who the Sprint is for, from Blake's copy (section 7), in plain words. */
export const WHO_FOR = {
  head: "Built for businesses that are up and running",
  yes: [
    "Your business does $500K or more in annual recurring revenue.",
    "You pay real money every month for software, outside help or work done by hand.",
    "You want AI working in your company, but you want proof before you spend money on it.",
    // 16 Dec 2026, at Blake's word: rewritten to his process (it was "You can let us see your sales and cost
    // reports (view-only is fine)."). DRAFT: for Blake.
    "You can send us your profit and loss report and vendor bills, and let us into a system when a fix needs it.",
  ],
  no: [
    "You don't have sales yet, or you're still figuring out what to sell.",
    "You want to play with AI, not get a result you can measure.",
    "You aren't the one who decides, and you can't bring that person to the calls.",
  ],
} as const;

/** Blake's FAQ for the Sprint (section 10), in plain words. The Sprint page prints it, with FAQPage data. */
export const SPRINT_FAQ: { q: string; a: string }[] = [
  { q: "What does it cost?", a: "Nothing up front. When we cut a cost you pay again and again, like a monthly bill or a yearly renewal, our fee is the first month of proven savings, minus any new costs the fix adds. You keep every month after that. If we don't save you money, you don't pay us." },
  { q: "What if you find money a vendor owes you, like a refund or a billing mistake?", a: "That money comes back only once, so the fee works differently. We count only what you really get back, minus any costs of getting it. Our fee is 30% of that, and you keep the other 70%." },
  { q: "How do you prove the savings?", a: "Before we build, we agree with you, in writing, on what you spend today. We also agree on how we'll measure the change. Once the savings show up in what you really spend, you get a Savings Proof Report. It lists each saving, and you get it before we send any bill." },
  // 17 Dec 2026 (blind review): the signs above are about hours, the fee is on money, so owners wondered. DRAFT: for Blake.
  { q: "Do I have to cut staff to see savings?", a: "No. You say yes or no to every idea, and we only build what you say yes to. The costs we look at first are ones you pay again and again, like overtime, software and outside services." },
  { q: "Will my team need to learn new software?", a: "No. We build inside the tools your team already uses." },
  { q: "How much of my time does this take?", a: "About 4 hours across a few short calls, plus a yes or no from you now and then. For the details, we can work with your bookkeeper or office manager." },
  // 16 Dec 2026, at Blake's word: rewritten to his process (it began "View-only access to your sales and cost
  // reports, or a few reports you send us. We never ask for passwords by email."). His last sentence is kept.
  // No promise about passwords: setting up a fix may mean signing in to a system (Blake, 16 Dec 2026). DRAFT: for Blake.
  { q: "What do you need to see?", a: "At first, just documents: your profit and loss report, vendor bills, software subscriptions and any SOPs or task lists you already have, sent by one person on your team. For the ideas you say yes to, your admin lets us into just the systems involved, or you send exports instead. You control every connection, and you can shut any of them off at any time." },
  { q: "What if you don't find anything worth building?", a: "You don't pay, and you keep everything we gave you: what we found, your Hidden Hours Report, your AI Scorecard and your AI Roadmap." },
  { q: "Are there any other costs?", a: "If a fix needs software from another company, we show you the cost first. Nothing is spent until you say yes. You pay that company yourself." },
  { q: "Who owns what you build?", a: "You do. Everything runs in your accounts, and you control it." },
  { q: "How long does it take?", a: "You see what we found on Day 7 and get your AI Roadmap on Day 14. We aim to turn the fix on by Day 30. How fast it goes depends on your tools and how quickly you say yes, and we'll be honest about timing at every step." },
  { q: "Can you guarantee how much I'll save?", a: "No, and be careful with anyone who does. What we do guarantee is this: if we don't save you money, you don't pay us." },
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
// 16 Dec 2026 (Blake): the call button says "Ready to Automate your Business?" (his words and
// capitals) "rather than Book a 15 Minute call", and it "should then take the clicker to the offer
// page". So every button that printed `cta` goes to `href`, the AI Profit Sprint page, and the
// Sprint page's own buttons (SPRINT_CTA) book the call. `name` is still the call itself. Later that
// day, once the home headline became "Do you want to Automate your business?", he changed the
// button to "Im Ready to Automate" (apostrophe added, his capitals kept).
export const OFFER = {
  name: "15-minute fit call",
  cta: "I'm Ready to Automate",
  href: "/ai-profit-sprint",
  short: "Book a fit call",
} as const;

/**
 * The self-serve quiz at /bottleneck, the first step for most visitors (30 Nov 2026). `cta` is
 * Blake's wording (30 Nov 2026), in line with what the result gives (the constraint, the course of
 * attack and the order we'd go in) and with the engagement (Diagnose, then the roadmap). `short`
 * is the header button. 1 Dec 2026 (Blake): the quiz has one name everywhere, the header button
 * included (it was "Find your bottleneck"). It was the "Personalized AI Roadmap" until 17 Dec 2026,
 * when a blind review found that name clashing with the Sprint's own AI Roadmap (its Day 14
 * report) and Blake renamed it: "we could do an AI Readiness assesment rather than roadmap". The
 * address stays /bottleneck so links already out keep working.
 */
export const QUIZ = {
  href: "/bottleneck",
  cta: "Get your AI Readiness Assessment in 3 minutes",
  short: "Get your AI Readiness Assessment",
  /**
   * The header button on a phone, where the full name doesn't fit beside the logo and menu. 17 Dec 2026 (blind
   * review): it has to fit on one line there (it wrapped onto two), so it is the name alone, shortened.
   */
  phone: "AI Assessment",
  /** 17 Dec 2026 (final review): a button that says what it does, where there's room for it (the home page's start card). */
  button: "Get your AI Assessment",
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
// 15 Dec 2026: Blake's section 6, word for word. 16 Dec 2026: in plain words, for the Sprint page
// and the home page alike. DRAFT: for Blake.
export const NOTHING_TO_FIX = {
  eyebrow: "The Keep-the-Savings Guarantee",
  head: "If we don't save you money, you don't pay us.",
  body: "No fee up front. No fee just to keep us on. You don't have to build anything we suggest. And if we can't find savings worth billing for, you still keep what we found, your Hidden Hours Report, your AI Scorecard and your full AI Roadmap.",
  close: "You only pay us out of money we've already put back in your business.",
} as const;

/**
 * Under the three report covers beside the guarantee (design plan, 16 Dec 2026): the covers show
 * what "you still keep" means. The reports are the ones NOTHING_TO_FIX.body names. DRAFT: for Blake.
 */
export const KEEP_COVERS_CAPTION = "Yours to keep, either way.";

/**
 * The home page's close and who leads the work, from Blake's copy (sections 8 and 9), word for
 * word, except the cap, which is SPRINT_CAP (5 since 17 Dec 2026; his copy said 3).
 */
// 15 Dec 2026: the home page's close is about where AI will pay, not only overhead; the line
// under it is Blake's (section 9). DRAFT: for Blake.
export const FINAL_CTA = {
  head: "Find out where AI will pay in your business.",
  under: `${SPRINT_CAP} Sprints a month. No upfront fee. Keep the savings.`,
} as const;

// Ours, DRAFT for Blake. Later on 15 Dec 2026 the Sprint's founder line left the home page (it's on
// the Sprint page, in SPRINT_LIMITED).
export const FOUNDER_LED =
  "You work directly with the people who diagnose your business and build the systems, from the first conversation to the upkeep.";

/**
 * What We Do's questions, rebuilt 17 Dec 2026 at Blake's word ("every question is essentially just an
 * objection and every answer is an overcome", after acquisition.com's FAQ; the pattern only, none of its
 * words). Each question is a doubt in the owner's own voice; each answer grants what's true in it, then
 * removes the risk with a fact from the Sprint copy. Blake's own lines are kept: "No. We build inside the
 * tools your team already uses." and "You do. Everything runs in your accounts, under your control." The
 * Sprint terms (no fee up front, the guarantee) are named as the Sprint's, because the month-to-month work
 * after it has its own price, which the site doesn't print. No hours figure for the owner's time (open
 * TODO), and no passwords or read-only promise (Blake, 16 Dec 2026). The last answer ends on the home
 * page's $50M line, so the two stay the same. DRAFT: for Blake.
 */
export const ADVISORY_FAQ_HEAD = "Your best reasons to wait, answered.";

export const ADVISORY_FAQ: { q: string; a: string }[] = [
  { q: "We're not a tech company. Is AI really for a business like ours?", a: "You don't need to be: you know your business, and the AI part is our job. It's for businesses with $500K or more in annual recurring revenue. They pay real money every month for software, outside help or work done by hand. It's not for you if you just want to play with AI instead of getting a result you can measure." },
  { q: "We tried AI already. It didn't do a thing for us.", a: "That's why we don't start with a tool. We start with your books and rank every idea by what it pays back compared to what it costs. Then we build one thing at a time and check it against your numbers before we start the next. And nothing gets built until you say yes." },
  { q: "I don't need another plan that sits in a drawer.", a: "Agreed, a plan alone changes nothing. The people who study your business also build the fix inside your tools, test it, turn it on and train your team. For 30 days after launch, if anything breaks, we fix it. After that, we can stay on to keep it running and take on what's next, so you're not the one babysitting it." },
  { q: "I don't have time for another project.", a: "That's fine, because we run it, not you. One person on your team, like your bookkeeper, sends a few documents, and the ideas come from those, not from your day. Your part is the calls at each checkpoint and a yes or no on each idea. You do need to be on those calls, because you're the one who decides." },
  { q: "My team won't go for this. Will they have to learn new software?", a: "No. We build inside the tools your team already uses. We also train the people who'll use it. It's there to take the retyping and chasing off their plate, not to replace them." },
  { q: "I don't want outsiders digging through my books and my systems.", a: "Fair, it's your business. At first we see only the documents one person on your team sends. After you say yes to an idea, your admin lets us into just the systems it needs, or you send us files instead. Every connection is yours to control, and you can shut any one off at any time." },
  { q: "I can't spend money on something that might not work.", a: "Then start with the AI Profit Sprint, which has no fee up front. Our fee is the first month of proven savings on a cost you pay again and again, minus any new costs the fix adds. Every month after that is yours. If we find nothing worth building, you pay nothing and keep what we found, plus your Hidden Hours Report, AI Scorecard and AI Roadmap." },
  { q: "Every AI company says it'll save me money. Can you promise how much?", a: "No, and be careful with anyone who does. What we do guarantee is this: if we don't save you money, you don't pay us. Before we build, we agree with you in writing on what you spend today and how we'll measure the change. When savings show up in what you really spend, each one goes in a Savings Proof Report you get before any bill." },
  { q: "I don't want to get stuck with you. If I leave, who owns what you built?", a: "You do. Everything runs in your accounts, under your control. After the Sprint, keeping us on is month to month." },
  { q: "Why not just hire someone, or have my team figure it out?", a: `You could. Either way, you pay first, in wages or your team's time, before you know if it pays off. In the AI Profit Sprint, there's no fee up front, and if we don't save you money, you don't pay us. ${HOME_HERO.subhead}` },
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
