/**
 * The trades we write for (Blake, 2026-11-04). This file holds only what the
 * site needs to list them: name, card words and page description. Each trade's
 * page is its own component in src/components/industries/, on purpose, so that
 * no page reads as another page with the name swapped.
 *
 * Rules for those pages:
 * - Voluntary admissions stay off these pages (Blake, 2026-11-05), and we still
 *   claim no client, result, experience or certification we lack (proof rule,
 *   src/lib/menu.ts). The shared fine print is in the footer.
 * - No claim of experience, specialist knowledge, results or legal advice.
 * - Every outside fact carries a numbered source from `S`, read on 2026-11-04.
 *   Anything without a number is our own reasoning, written so it reads that way.
 * - No invented numbers. Searches are plain-word examples, not volume figures.
 * - Our own ranking numbers appear only on the HVAC and dental pages, each trade's own,
 *   with date and basis. The other four trades have no scans, so they get rules and
 *   what we will do. A dental finding never goes on an HVAC page as if it held there.
 * - Each page says what comes first for its trade, in its own words.
 *
 * Rule numbers and dollar figures are Texas or federal, because Texas is where
 * Devize scans today. A layperson read them, from public copies. A lawyer should
 * check them before launch (offerCopyConfirmed in launch-gate.json).
 *
 * TODO(Blake): all of the wording on these pages is draft, for you to read. Accounting, tax,
 * audit and insurance joined on 15 Dec 2026, and every list puts the professional firms first.
 */

export type Source = { label: string; url: string };

export const S = {
  ranking: { label: "Google: How to improve your local ranking", url: "https://support.google.com/business/answer/7091" },
  guidelines: { label: "Google: Guidelines for representing your business", url: "https://support.google.com/business/answer/3038177" },
  serviceArea: { label: "Google: Manage your service area", url: "https://support.google.com/business/answer/9157481" },
  hours: { label: "Google: Set special and holiday hours", url: "https://support.google.com/business/answer/6303076" },
  contribution: { label: "Google: Maps user contributed content policy (fake engagement)", url: "https://support.google.com/contributionpolicy/answer/7400114" },
  spam: { label: "Google Search: Spam policies, including doorway abuse", url: "https://developers.google.com/search/docs/essentials/spam-policies" },
  healthAds: { label: "Google Ads policy: Health in personalized advertising", url: "https://support.google.com/adspolicy/answer/16701855" },
  ga: { label: "Google: HIPAA and Google Analytics", url: "https://support.google.com/analytics/answer/13297105" },
  ftc: { label: "FTC: Consumer Reviews and Testimonials Rule, questions and answers", url: "https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers" },
  fcc: { label: "47 CFR 64.1200: FCC rules on calls and texts", url: "https://www.law.cornell.edu/cfr/text/47/64.1200" },
  gas: { label: "CenterPoint Energy: What to do if you smell natural gas", url: "https://actioncenter.centerpointenergy.com/en-us/resources/what-should-you-do-if-you-smell-natural-gas" },
  tx7571: { label: "Texas: 16 Tex. Admin. Code 75.71, HVAC contracting companies", url: "https://www.law.cornell.edu/regulations/texas/16-Tex-Admin-Code-SS-75-71" },
  tx36710: { label: "Texas: 22 Tex. Admin. Code 367.10, plumbing license number display", url: "https://www.law.cornell.edu/regulations/texas/22-Tex-Admin-Code-SS-367-10" },
  tx3679: { label: "Texas: 22 Tex. Admin. Code 367.9, advertising plumbing", url: "https://www.law.cornell.edu/regulations/texas/22-Tex-Admin-Code-SS-367-9" },
  elite: { label: "National Law Review: Dental practice pays $10,000 over Yelp replies", url: "https://natlawreview.com/article/dental-practice-pays-10000-hipaa-settlements-disclosing-personal-health-information" },
  igbinadolor: { label: "HHS, March 2022: Four HIPAA enforcement actions, including a $50,000 penalty on a dental practice", url: "https://www.hhs.gov/about/news/2022/03/28/four-hipaa-enforcement-actions-hold-healthcare-providers-accountable-with-compliance.html" },
  newVision: { label: "HHS: Dental practice settlement, $23,000", url: "https://www.hhs.gov/hipaa/for-professionals/compliance-enforcement/agreements/new-vision/index.html" },
  manasa: { label: "Nixon Peabody: HIPAA-regulated entities and online reviews", url: "https://nixonpeabody.com/insights/articles/2023/07/13/hipaa-regulated-entities-must-use-caution-responding-to-online-reviews" },
  ba: { label: "45 CFR 160.103: definition of business associate", url: "https://www.law.cornell.edu/cfr/text/45/160.103" },
  reminders: { label: "HHS: Are appointment reminders allowed under HIPAA without authorization?", url: "https://www.hhs.gov/hipaa/for-professionals/faq/286/are-appointment-reminders-allowed-under-hipaa-without-authorization/index.html" },
  ecri: { label: "Fierce Healthcare: ECRI flags misuse of AI chatbots as top health tech hazard for 2026", url: "https://www.fiercehealthcare.com/health-tech/ecri-flags-misuse-ai-chatbots-top-health-tech-hazard-2026" },
  tx10857: { label: "Texas: 22 Tex. Admin. Code 108.57, dental advertising", url: "https://www.law.cornell.edu/regulations/texas/22-Tex-Admin-Code-SS-108-57" },
  tx10852: { label: "Texas: 22 Tex. Admin. Code 108.52, dental advertising under a trade name", url: "https://www.law.cornell.edu/regulations/texas/22-Tex-Admin-Code-SS-108-52" },
  tx10860: { label: "Texas: 22 Tex. Admin. Code 108.60, keeping copies of dental ads", url: "https://www.law.cornell.edu/regulations/texas/22-Tex-Admin-Code-SS-108-60" },
  tx101201: { label: "Texas Occupations Code 101.201: health care advertising", url: "https://texas.public.law/statutes/tex._occ._code_section_101.201" },
  aba496: { label: "ABA Journal: Formal Opinion 496 on negative online reviews", url: "https://abajournal.com/news/article/lawyers-must-use-caution-responding-to-negative-online-reviews" },
  tx701: { label: "Texas Rule 7.01: communications about a lawyer's services", url: "https://www.legalethicstexas.com/resources/rules/texas-disciplinary-rules-of-professional-conduct/communications-concerning-a-lawyers-services/" },
  tx704: { label: "Texas Rule 7.04: filing advertisements", url: "https://www.legalethicstexas.com/resources/rules/texas-disciplinary-rules-of-professional-conduct/filing-requirements-for-advertisements-and-solicitation-communications/" },
  txBar: { label: "State Bar of Texas: Solicitation and barratry", url: "https://www.texasbar.com/Content/NavigationMenu/ForLawyers/GrievanceandEthics/SolicitationandBarratry/default.htm" },
  penal3812: { label: "Texas Penal Code 38.12: barratry and solicitation", url: "https://texas.public.law/statutes/tex._penal_code_section_38.12" },
  florida241: { label: "The Florida Bar: Ethics Opinion 24-1 on generative AI", url: "https://www.floridabar.org/etopinions/opinion-24-1/" },
  tx705: { label: "Texas Professional Ethics Committee: Opinion 705 on generative AI", url: "https://legalethicstexas.com/resources/opinions/opinion-705/" },
  tx801: { label: "Texas Occupations Code 801.353: veterinarian and client confidentiality", url: "https://texas.public.law/statutes/tex._occ._code_section_801.353" },
  tx57330: { label: "Texas: 22 Tex. Admin. Code 573.30, veterinary advertising", url: "https://www.law.cornell.edu/regulations/texas/22-Tex-Admin-Code-SS-573-30" },
  // Read 2026-11-04 and 2026-11-05 for the ad plans.
  seoGuide: { label: "Google Search Central: Do you need an SEO?", url: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo" },
  lsaMove: { label: "Google Ads: Local Services Ads moving into Performance Max", url: "https://support.google.com/google-ads/answer/17213585" },
  aiMax: { label: "Google Ads: AI Max for Search campaigns", url: "https://support.google.com/google-ads/answer/15909989" },
  budget: { label: "Google Ads: How daily budgets work", url: "https://support.google.com/google-ads/answer/6385083" },
  trademark: { label: "Google Ads policy: Trademarks", url: "https://support.google.com/adspolicy/answer/6118" },
} satisfies Record<string, Source>;

export type Industry = {
  slug: string;
  /** The nav label and the carousel card's title. */
  name: string;
  /** The page's <title>. */
  title: string;
  metaDescription: string;
  /** The carousel card's line: this trade's own bad moment. */
  hook: string;
  /**
   * The card's short line, which fades out. Cut down from the trade page's own opening.
   * Copy pass 30 Nov 2026 (DRAFT, for Blake): the dental, law, walk-in, vet and plumbing lines
   * now point at the call nobody gets to and the hours it takes, from each trade's own workflow
   * below, instead of listings and reviews. The bar-rule clause on law stays word for word.
   * Bold pass 30 Nov 2026 (DRAFT, for Blake): every `hook` and `line` rewritten so each card ends
   * on who gets the job when nobody answers, or the hours the desk loses. The workflow steps and
   * notes below are unchanged, and so is law's bar-rule clause.
   * 15 Dec 2026 (Blake: the home page's industry section was "only alluding toward the AI voice
   * receptionist"): every `hook` and `line` now names the back-office work across the trade's own
   * workflow below (quotes, invoices, insurance checks, intake, reminders), not the missed call.
   * Law's bar-rule clause is unchanged. DRAFT: for Blake.
   */
  line: string;
  /** One search someone types in that moment. */
  search: string;
  /** Does the audit's competitor comparison run for this trade today? */
  compared: boolean;
  /**
   * How a job usually moves through this kind of business, and where it tends to get
   * stuck (30 Nov 2026 repositioning). Our own reasoning about the typical shop, not a
   * measurement, so the page says "usually" and the map is redrawn for each client.
   */
  workflow: WorkflowStep[];
  /** One line under the map: what has to be true before AI touches this step here. */
  workflowNote?: string;
  /**
   * The industry hub (src/lib/hubs/industries.ts) that holds this trade's blog and FAQ. Blake,
   * 15 Dec 2026: the industry pages link to their blog and FAQ at the top, so a reader finds
   * them from the industry page or from the blog. Several trades can share one hub.
   */
  hub: string;
  /** Which group it lists under, on /industries and in the order everywhere else. */
  group: IndustryGroup;
};

export type IndustryGroup = "professional" | "healthcare" | "logistics" | "home";

/**
 * The groups, in order (Blake, 15 Dec 2026: the white-collar professions are "higher impact than
 * any of the home service business"), so professional firms list first everywhere.
 * 17 Dec 2026 (Blake: "remove ecommerce companies, I would like to keep a service based focus"):
 * the ecommerce page came off, so "Logistics and ecommerce" is now Logistics. Every industry here sells a service.
 */
export const INDUSTRY_GROUPS: { id: IndustryGroup; label: string }[] = [
  { id: "professional", label: "Professional services" },
  { id: "healthcare", label: "Healthcare" },
  { id: "logistics", label: "Logistics" },
  { id: "home", label: "Construction and home services" },
];

/**
 * How much of a step AI can take on, by the rubric the flow chart's legend states (job-flow.tsx):
 * high, AI can run most of it and a person checks the exceptions; medium, AI prepares a good part
 * and a person reviews and decides; low, the heart of the step needs a person. Our own reasoning
 * about a typical business, like the rest of the map, not a measurement.
 */
export type Potential = "high" | "medium" | "low";

/**
 * One step of a job. `step`, `stuck` and `ai` are the 30 Nov 2026 map. 17 Dec 2026 (Blake: the map
 * as a flow chart, each step with "the description as well as the automation potential"): `does`
 * says what normally happens there, `who` and `tools` who does it and what it runs on (generic
 * kinds, never a brand), and `potential` how much of it AI can take on. DRAFT: for Blake.
 * The steps run in the order a job moves, since the flow chart draws an arrow between each pair
 * (17 Dec 2026): plumbing's quote follow-up comes before the bill, and vet reminders close the loop
 * into the next booking. Every step's words are unchanged.
 */
export type WorkflowStep = { step: string; stuck: string; ai: string; does: string; who: string; tools: readonly string[]; potential: Potential };

const ENTRIES: Industry[] = [
  // 15 Dec 2026 (Blake: the industries didn't include the ones he added, "tax, Audit, Accounting
  // Legal etc."): accounting, tax, audit and insurance, each with its own page and the hub of the
  // same name. No outside facts and no rules cited, so none needs a source; the notes say only
  // what we won't do. DRAFT: for Blake, every word.
  {
    slug: "accounting-firms",
    hub: "accounting-firms",
    group: "professional",
    name: "Accounting Firms",
    title: "Accounting Firms",
    metaDescription:
      "Where work gets stuck in an accounting firm, from chasing client documents to the monthly close, and what AI can take on at each step.",
    hook: "Chasing receipts. Coding by hand. Closing the month late.",
    line:
      "The first week of every month goes to chasing statements and receipts, coding the same vendors by hand and rebuilding the same reports, before anyone gets to the advice clients value most.",
    search: "cpa firm near me",
    compared: false,
    workflow: [
      { step: "Client onboarding", stuck: "Engagement letters, bank access and prior-year files get chased by email, one client at a time.", ai: "New clients get one checklist that asks for every document and connection, and reminds them until it's done.", does: "A new client agrees to the work in writing. The firm sets up their file, connects their bank accounts and learns how the business runs.", who: "Partner, office staff and client", tools: ["Practice software", "E-signature", "Client portal"], potential: "high" },
      { step: "Document collection", stuck: "Statements and receipts arrive late and in every format, and someone has to chase and rename each one.", ai: "Documents are requested on a schedule, read when they arrive, and filed to the right client and month.", does: "Clients send their bank and card statements, receipts and bills, so the firm has what it needs to keep the books up to date.", who: "Bookkeeper and client", tools: ["Client portal", "Email", "Shared drive"], potential: "high" },
      { step: "Coding and reconciliation", stuck: "Staff code the same vendors the same way every month, by hand.", ai: "Transactions get a suggested category and match from the client's own history, for a person to approve.", does: "Each transaction is put in the right category, and the books are checked against the bank and card statements until every balance matches.", who: "Bookkeeper", tools: ["Accounting software", "Bank feeds", "Spreadsheets"], potential: "medium" },
      { step: "Monthly close and reporting", stuck: "Reports get rebuilt every month and reviewed in a rush at the end.", ai: "Draft financials and variance notes are prepared for review, with anything unusual flagged.", does: "The accountant makes the month's final entries, closes the books, and prepares the profit and loss, balance sheet and other reports for the client.", who: "Staff accountant and manager", tools: ["Accounting software", "Spreadsheets", "Report templates"], potential: "medium" },
      { step: "Client questions and advisory", stuck: "The same questions come in by email all month, and the advisory work keeps getting pushed back.", ai: "Routine questions get a drafted answer from the client's own numbers, for a person to check and send.", does: "The firm answers questions about the client's books and meets with owners to talk through cash, taxes and plans for the business.", who: "Partner, accountant and client", tools: ["Email", "Phone", "Video calls"], potential: "low" },
    ],
    workflowNote: "Nothing here signs off a set of books or advises a client on its own: your team reviews every number before a client sees it.",
  },
  {
    slug: "tax-firms",
    hub: "tax-firms",
    group: "professional",
    name: "Tax Firms",
    title: "Tax Firms",
    metaDescription:
      "Where work gets stuck in a tax firm, from organizers and missing documents to review and filing, and what AI can take on at each step.",
    hook: "Tax season runs on chasing documents.",
    line:
      "Organizers nobody returns, missing 1099s, figures keyed into tax software by hand, and the same where's-my-refund calls, while extensions pile up and planning conversations never happen.",
    search: "tax preparer near me",
    compared: false,
    workflow: [
      { step: "Engagement and organizers", stuck: "Organizers and engagement letters go out, and half come back only after three reminders.", ai: "Each client gets a checklist built from last year's return, with reminders until it's complete.", does: "Before the season starts, the firm sends each client an engagement letter to sign and an organizer that asks about their year.", who: "Office manager and client", tools: ["Client portal", "E-signature", "Email"], potential: "high" },
      { step: "Document intake", stuck: "W-2s, 1099s and K-1s arrive as photos and PDFs, and someone sorts and renames every one.", ai: "Documents are read when they arrive, matched to the client's checklist, and anything missing is requested.", does: "Clients send their tax forms, statements and receipts, and staff log each one in the client's file so the return can be started.", who: "Office staff and client", tools: ["Client portal", "Scanner", "Shared drive"], potential: "high" },
      { step: "Data entry and preparation", stuck: "Preparers key the same figures from documents into the tax software.", ai: "Figures are pulled from the documents into a draft for the preparer to check.", does: "A preparer enters the client's figures into the tax software and works through the return, form by form, to build a first draft.", who: "Tax preparer", tools: ["Tax software", "Shared drive", "Spreadsheets"], potential: "medium" },
      { step: "Review and open questions", stuck: "Questions for clients sit in email threads while the deadline gets closer.", ai: "Open items are tracked return by return, and clients get clear, specific questions to answer.", does: "A senior preparer or partner reviews the return line by line, and the firm asks the client about anything missing or unclear.", who: "Partner, tax preparer and client", tools: ["Tax software", "Client portal", "Email"], potential: "low" },
      { step: "Filing, status and next year", stuck: "Clients call to ask where their return or refund is, and planning ideas get lost after the season.", ai: "Clients get status updates as their return moves, and planning ideas are noted for a person to raise.", does: "Once the client signs to approve it, the firm e-files the return, checks that it was accepted, and notes ideas to plan for next year.", who: "Tax preparer, office staff and client", tools: ["Tax software", "E-signature", "Client portal"], potential: "medium" },
    ],
    workflowNote: "Nothing here prepares, signs or files a return on its own, or gives tax advice: a preparer reviews every figure, and client information stays in systems you control.",
  },
  {
    slug: "audit-firms",
    hub: "audit-firms",
    group: "professional",
    name: "Audit Firms",
    title: "Audit Firms",
    metaDescription:
      "Where work gets stuck in an audit firm, from PBC requests to testing, workpapers and review, and what AI can take on at each step.",
    hook: "PBC lists, tick and tie, and last year's workpapers, by hand.",
    line:
      "Fieldwork waits on support clients send late, staff match samples to documents by hand, and workpapers get rolled forward and reformatted, so review time goes to tie-outs instead of judgment.",
    search: "audit firm for small business",
    compared: false,
    workflow: [
      { step: "Planning and PBC requests", stuck: "The PBC list goes out as a spreadsheet, and tracking what's arrived takes someone all season.", ai: "Requests are sent and tracked item by item, with reminders and one live status for the client and your team.", does: "The team learns the client's business and risks, plans what to test, and sends the client a list of records to provide.", who: "Audit partner and manager", tools: ["Audit software", "Spreadsheets", "Client portal"], potential: "medium" },
      { step: "Collecting support", stuck: "Support arrives in batches, badly named, and someone matches each file to its request.", ai: "Uploads are read, matched to the request they answer, and gaps are flagged.", does: "The client sends invoices, bank statements, contracts and other records, and the team makes sure each one is complete before testing starts.", who: "Audit senior and client", tools: ["Client portal", "Shared drive", "Email"], potential: "high" },
      { step: "Testing and sampling", stuck: "Staff tick and tie samples to invoices and bank records by hand.", ai: "Samples are matched to their support and differences listed, for staff to examine and conclude on.", does: "Staff choose samples of transactions and test each one against its source records to see that the numbers are right.", who: "Staff auditor and audit senior", tools: ["Audit software", "Spreadsheets"], potential: "medium" },
      { step: "Workpapers", stuck: "Workpapers get rolled forward from last year's file and reformatted by hand.", ai: "Workpapers are rolled forward with this year's figures, and tie-outs are prepared for review.", does: "Each area of the audit gets a workpaper that shows what was tested, what was found, and how it ties back to the client's numbers.", who: "Staff auditor and audit senior", tools: ["Audit software", "Spreadsheets", "Shared drive"], potential: "medium" },
      { step: "Review and reporting", stuck: "Review notes go back and forth, and draft statements get retyped.", ai: "Review notes are tracked to close, and draft statements are assembled from the trial balance for a person to finish.", does: "Managers and partners review the work and clear their notes, then the firm issues its report with the final financial statements.", who: "Audit manager and partner", tools: ["Audit software", "Document templates"], potential: "low" },
    ],
    workflowNote: "Nothing here forms an opinion or replaces professional judgment: your team examines, concludes and signs, inside your firm's own quality and independence requirements.",
  },
  {
    slug: "insurance-agencies",
    hub: "insurance-agencies",
    group: "professional",
    name: "Insurance Agencies",
    title: "Insurance Agencies",
    metaDescription:
      "Where work gets stuck in an insurance agency, from intake and quoting to service requests and renewals, and what AI can take on at each step.",
    hook: "The same applicant, typed into every carrier's portal.",
    line:
      "Producers re-enter the same details into each carrier's site, renewals depend on someone working down a list, and the service team spends the day on certificates and policy questions.",
    search: "business insurance agent near me",
    compared: false,
    workflow: [
      { step: "Intake", stuck: "Applicants answer the same questions by phone, then again on a form.", ai: "One intake collects everything once and puts it in your agency management system.", does: "A person or business asks for coverage, and the agency gathers what it needs to quote: who they are, what they own and past claims.", who: "Account manager and applicant", tools: ["Agency software", "Web forms", "Phone"], potential: "high" },
      { step: "Quoting", stuck: "Producers retype the same details into each carrier's site.", ai: "Applicant details are prepared for each carrier, and quotes are gathered into one comparison for the producer.", does: "The agency sends the applicant's details to several insurance companies, and the producer compares the quotes that come back.", who: "Producer and account manager", tools: ["Carrier websites", "Quoting software", "Agency software"], potential: "medium" },
      { step: "Binding and onboarding", stuck: "Signatures, payments and documents get chased by email.", ai: "Clients get one checklist for signatures, payment and documents, with reminders.", does: "The client chooses a policy, signs and pays, the agency asks the insurance company to start coverage, and the new policy is set up.", who: "Account manager and client", tools: ["E-signature", "Online payments", "Agency software"], potential: "medium" },
      { step: "Service requests", stuck: "Certificates, ID cards and policy questions take up the service team's day.", ai: "Routine requests are answered or prepared from the policy on file, for a person to send.", does: "Clients ask for certificates of insurance, ID cards, policy changes and answers about their policy, and the service team handles each one.", who: "Account manager and client", tools: ["Agency software", "Carrier websites", "Email"], potential: "high" },
      { step: "Renewals", stuck: "Renewals get worked late, and coverage gaps never get raised.", ai: "Renewals are flagged early with a remarketing draft, and gaps are noted for the producer to raise.", does: "Before a policy ends, the agency checks it with the client, shops it with other insurance companies if needed, and renews it.", who: "Producer and account manager", tools: ["Agency software", "Quoting software", "Email"], potential: "medium" },
    ],
    workflowNote: "Nothing here binds coverage or advises on it: a licensed agent makes every coverage decision and recommendation.",
  },
  // 15 Dec 2026 (Blake: "Logistics, Construction and Ecommerce should have pages"): each with its own
  // page and the hub of the same name. 17 Dec 2026 (Blake: "remove ecommerce companies, I would like to keep a service based focus"):
  // ecommerce came off again, page and hub. It never reached the live site. No outside facts and no rules cited, so none needs a source.
  // DRAFT: for Blake, every word.
  {
    slug: "logistics-companies",
    hub: "logistics-companies",
    group: "logistics",
    name: "Logistics Companies",
    title: "Logistics Companies",
    metaDescription:
      "Where work gets stuck in a logistics company, from quotes and load booking to proof of delivery and billing, and what AI can take on at each step.",
    hook: "Rate requests, check calls and paperwork, all by hand.",
    line:
      "Quotes get built from scratch for every request, dispatchers spend the day on check calls and status emails, and invoices wait on proof of delivery that someone has to chase and match.",
    search: "freight company near me",
    compared: false,
    workflow: [
      { step: "Quotes and rate requests", stuck: "Rate requests arrive by email and phone, and each quote gets built by hand from rate sheets and past loads.", ai: "Requests are read as they arrive, and a draft quote is built from your rates and lane history for a person to check and send.", does: "A shipper asks what it costs to move a load. Someone checks the route, the rates and which trucks are free, then sends back a price.", who: "Sales rep and customer", tools: ["Email", "Phone", "Rate sheets"], potential: "medium" },
      { step: "Booking and dispatch", stuck: "Load details get retyped from emails into the TMS, then again into messages to carriers or drivers.", ai: "Load details land in your TMS from the email or tender, ready for a dispatcher to assign.", does: "The load gets entered into the system, then a dispatcher picks a truck or carrier and sends over the pickup details.", who: "Dispatcher and driver", tools: ["Dispatch software", "Email", "Phone"], potential: "medium" },
      { step: "Tracking and check calls", stuck: "Dispatchers spend hours calling for status and answering where's-my-shipment emails.", ai: "Status is gathered from tracking and driver updates, and customers get updates without a call.", does: "While the load is on the road, someone checks where it is, calls the driver for updates and tells the customer.", who: "Dispatcher, driver and customer", tools: ["Phone", "GPS tracking", "Email"], potential: "high" },
      { step: "Proof of delivery and documents", stuck: "PODs, BOLs and lumper receipts arrive as photos and get matched to loads by hand.", ai: "Documents are read, matched to the right load, and anything missing is requested.", does: "After delivery, the driver sends the signed delivery papers and any receipts, and someone files each one with the right load.", who: "Driver and billing clerk", tools: ["Driver app", "Email", "Shared drive"], potential: "high" },
      { step: "Billing and carrier pay", stuck: "Invoices wait until the paperwork is complete, and accessorials get missed.", ai: "Invoices are drafted as soon as the documents match, with accessorials flagged for a person to approve.", does: "Once the papers are in, the customer gets an invoice with any extra charges, and the carrier or driver gets paid.", who: "Billing clerk and bookkeeper", tools: ["Accounting software", "Dispatch software", "Email"], potential: "medium" },
    ],
    workflowNote: "Nothing here commits a rate, tenders a load or pays a carrier on its own: your team approves every quote, assignment and payment.",
  },
  {
    slug: "construction-companies",
    hub: "construction-companies",
    group: "home",
    name: "Construction Companies",
    title: "Construction Companies",
    metaDescription:
      "Where work gets stuck in a construction company, from estimates and bids to change orders and pay applications, and what AI can take on at each step.",
    hook: "Estimates, RFIs and change orders, typed after hours.",
    line:
      "Takeoffs and estimates eat evenings, RFIs and submittals live in email threads, daily reports get written from memory, and change orders get billed late or not at all.",
    search: "general contractor near me",
    compared: false,
    workflow: [
      { step: "Bids and estimates", stuck: "Plans get read and quantities counted by hand, and the estimate gets built in a spreadsheet after hours.", ai: "Quantities and line items are drafted from the plans and your past estimates, for an estimator to check and price.", does: "The estimator reads the plans, counts what the job needs, and prices labor and materials into a bid that is due by a set date.", who: "Estimator and owner", tools: ["PDF plans", "Estimating software", "Spreadsheets"], potential: "medium" },
      { step: "Sub and supplier quotes", stuck: "Bid invitations go out one by one, and quotes come back in every format to compare.", ai: "Invitations go out and follow up on their own, and quotes come back into one side-by-side comparison.", does: "The company asks subcontractors and suppliers to price their part of the work, then picks which quotes to carry in the bid.", who: "Estimator", tools: ["Email", "Phone", "Spreadsheets"], potential: "high" },
      { step: "RFIs and submittals", stuck: "RFIs, submittals and their answers live in email threads nobody can search.", ai: "RFIs and submittals are logged, tracked to an answer, and chased when they go quiet.", does: "Questions about the plans go to the architect as RFIs. Product sheets and drawings go out as submittals for approval before work starts.", who: "Project manager", tools: ["Email", "Project software", "Shared drive"], potential: "high" },
      { step: "Daily reports and change orders", stuck: "Daily logs get written from memory, and extra work gets done before anyone writes the change order.", ai: "Daily reports are drafted from site notes and photos, and extra work is flagged for a change order before it's forgotten.", does: "The superintendent writes down each day's crews, weather, deliveries and problems. Work beyond the contract gets priced and signed as a change order.", who: "Superintendent and project manager", tools: ["Phone camera", "Project software", "Paper forms"], potential: "medium" },
      { step: "Pay applications and closeout", stuck: "Pay apps, lien waivers and closeout documents get assembled by hand every month.", ai: "Pay applications and waivers are drafted from the schedule of values and the work done, for a person to review and send.", does: "Each month the company bills the client for the work done so far. At the end it hands over warranties, manuals and final drawings.", who: "Project manager and bookkeeper", tools: ["Accounting software", "Spreadsheets", "Shared drive"], potential: "medium" },
    ],
    workflowNote: "Nothing here prices a bid, signs a contract or approves a change order on its own: your estimators and project managers make every call.",
  },
  {
    slug: "hvac",
    hub: "home-services",
    group: "home",
    name: "HVAC",
    title: "HVAC Companies",
    metaDescription:
      "Where work gets stuck in an HVAC company, from the after-hours call to the maintenance plan, and what AI can take on at each step.",
    hook: "Tickets on the dash. Renewals nobody chased.",
    line:
      "Invoices go out days late, dispatch runs on phone calls and memory, and maintenance plans lapse because renewals depend on someone working down a list.",
    search: "ac not cooling",
    compared: true,
    workflow: [
      { step: "The call comes in", stuck: "Calls land while every tech and the office are busy, and after hours they roll to voicemail.", ai: "An AI receptionist answers, says it's an AI, takes the details and hands urgent calls to your on-call tech.", does: "A customer calls about no heat, no cooling or a tune-up, and someone takes down their name, address, the problem and how soon they need help.", who: "Office staff and customer", tools: ["Phone", "Answering service", "Field service software"], potential: "high" },
      { step: "Booking and dispatch", stuck: "Someone has to match the job to a tech, a truck and a time slot, usually by phone and memory.", ai: "Jobs arrive already sorted by type, area and urgency, with open slots suggested from your schedule.", does: "The dispatcher puts the job on the board, picks a tech with the right skills nearby, and tells the customer when to expect them.", who: "Dispatcher and technician", tools: ["Field service software", "Phone", "Text messages"], potential: "medium" },
      { step: "Diagnosis and quote", stuck: "Replacement quotes wait until the tech or owner has time to write them up at night.", ai: "Notes and photos from the visit become a draft quote for a person to check and send the same day.", does: "The tech checks the system and finds what is wrong, then fixes it or lays out repair and replacement options with prices.", who: "Technician and owner", tools: ["Diagnostic tools", "Phone camera", "Field service software"], potential: "low" },
      { step: "Invoice and payment", stuck: "Tickets pile up on the dash and invoices go out days late.", ai: "The finished job becomes an invoice and a payment link, and late ones get a reminder.", does: "When the job is done, the tech closes the ticket, the office turns it into an invoice, and the payment gets recorded once the customer pays.", who: "Technician, office manager and customer", tools: ["Field service software", "Accounting software", "Card reader"], potential: "high" },
      { step: "Maintenance and follow-up", stuck: "Tune-up reminders and plan renewals depend on someone working down a list.", ai: "Reminders go out on schedule to customers who opted in, and replies land as bookings.", does: "Customers on a maintenance plan get a tune-up before summer and winter, and their plans come up for renewal every year.", who: "Office staff and technician", tools: ["Field service software", "Text messages", "Email"], potential: "high" },
    ],
  },
  {
    slug: "dental-clinics",
    hub: "healthcare-practices",
    group: "healthcare",
    name: "Dental Clinics",
    title: "Dental Clinics",
    metaDescription:
      "Where work gets stuck in a dental practice, from intake and insurance checks to recall, and what AI can take on at each step.",
    hook: "Hours on insurance checks. Treatment plans nobody books.",
    line:
      "Your front desk verifies plans by phone or portal before every clinic day, cancelled chairs sit empty, and accepted treatment stalls when nobody follows up.",
    search: "emergency dentist near me",
    compared: true,
    workflow: [
      { step: "Calls and new-patient intake", stuck: "The front desk answers phones while checking in the patient standing in front of them.", ai: "Overflow and after-hours calls get answered, and new-patient details are taken before the first visit.", does: "The front desk answers calls, books new patients and takes their contact details, insurance and health history.", who: "Front desk and patient", tools: ["Phone", "Practice software", "Web forms"], potential: "high" },
      { step: "Insurance checks", stuck: "Verifying each patient's plan by phone or portal eats hours before every clinic day.", ai: "Eligibility checks run ahead of the schedule and flag only the ones a person needs to look at.", does: "The office confirms a patient's coverage is active and notes what it pays for, like cleanings, fillings or crowns, and what the patient may owe.", who: "Front desk and insurance coordinator", tools: ["Insurance portals", "Phone", "Practice software"], potential: "high" },
      { step: "Scheduling and confirmations", stuck: "Open chairs from cancellations rarely get filled in time.", ai: "Confirmations and a short-notice list fill cancelled slots without someone dialling through names.", does: "The front desk books cleanings and treatment visits with the right provider and chair, then confirms with each patient before the visit.", who: "Front desk and patient", tools: ["Practice software", "Text messages", "Phone"], potential: "high" },
      { step: "Treatment plans", stuck: "Accepted-in-principle treatment stalls when nobody follows up on the plan.", ai: "Unscheduled treatment surfaces as a daily list with a drafted message for the team to send.", does: "The dentist lays out the work a patient needs, and a treatment coordinator goes over the cost and coverage and books the visits.", who: "Dentist and treatment coordinator", tools: ["Practice software", "Printed estimates", "Phone"], potential: "low" },
      { step: "Recall and reviews", stuck: "Six-month recalls and review requests slip when the desk is busy.", ai: "Recall reminders and review requests go out on schedule, the same way for every patient.", does: "When a patient is due for a cleaning or checkup, the office reaches out to book it, and patients are asked for a review after their visit.", who: "Front desk", tools: ["Practice software", "Text messages", "Email"], potential: "high" },
    ],
    workflowNote: "Any step that touches patient information waits until a privacy program and signed agreements with every vendor are in place.",
  },
  {
    slug: "law-firms",
    hub: "law-firms",
    group: "professional",
    name: "Law Firms",
    title: "Law Firms",
    metaDescription:
      "Where work gets stuck in a law firm, from first contact to client updates, and what AI can take on at each step.",
    hook: "The same facts, typed three times. Drafts at attorney rates.",
    line:
      "Intake gets retyped from calls into forms into the case system, routine first drafts eat attorney hours, and time entries get rebuilt at month's end. And bar rules limit what your ads and review replies can say.",
    search: "dui lawyer near me",
    compared: false,
    workflow: [
      { step: "First contact", stuck: "Potential clients call once, at odd hours, and rarely leave a message.", ai: "Every call and form gets a reply that says it's an AI and not a lawyer, and takes facts only.", does: "Someone with a legal problem calls, fills in a web form or sends a message, and the firm takes their name, number and what happened.", who: "Receptionist and potential client", tools: ["Phone", "Web forms", "Website chat"], potential: "high" },
      { step: "Intake and conflict check", stuck: "Paralegals re-type the same facts from calls and forms into the case system.", ai: "Intake answers land in your system as a structured record, ready for a person's conflict check.", does: "Staff record the person's facts and the other people involved, then check those names against current and past clients before going further.", who: "Paralegal and attorney", tools: ["Practice software", "Web forms"], potential: "medium" },
      { step: "Consultation booking", stuck: "Back-and-forth over times loses people who are deciding quietly.", ai: "Qualified leads get a booking link to the attorney's open times straight away.", does: "The firm sets a first meeting between the potential client and an attorney, and tells them what to bring.", who: "Receptionist and potential client", tools: ["Scheduling software", "Email", "Text messages"], potential: "high" },
      { step: "Document preparation", stuck: "First drafts of routine documents take attorney hours that could be billed elsewhere.", ai: "Drafts are assembled from your own templates for an attorney to review and sign off.", does: "Attorneys and paralegals draft the letters, contracts and court papers the matter needs, often starting from the firm's past work.", who: "Attorney and paralegal", tools: ["Word processing", "Document templates", "Practice software"], potential: "medium" },
      { step: "Client updates and billing", stuck: "Clients call for status, and time entries get reconstructed at month's end.", ai: "Routine status updates and draft time entries are prepared for a person to approve.", does: "The firm tells clients where their matter stands, records the time spent on it, and sends a bill each month.", who: "Attorney, paralegal and billing clerk", tools: ["Practice software", "Billing software", "Email"], potential: "medium" },
    ],
    workflowNote: "Nothing here gives legal advice, and nothing goes live without your written sign-off and your bar's rules on AI and client confidentiality.",
  },
  {
    slug: "walk-in-clinics",
    hub: "healthcare-practices",
    group: "healthcare",
    name: "Walk-In Clinics",
    title: "Walk-In Clinics",
    metaDescription:
      "Where work gets stuck in a walk-in clinic, from \"are you open\" to follow-up, and what AI can take on at each step.",
    hook: "Clipboards retyped. Claims held up at the desk.",
    line:
      "Patients fill in forms that staff type in again, coverage checks hold up the line, and claims and follow-ups wait for someone to find time.",
    search: "walk in clinic open now",
    compared: false,
    workflow: [
      { step: "Before they arrive", stuck: "Staff field the same calls all day: are you open, how long is the wait, do you take my plan.", ai: "Those questions get answered from your live hours, wait and plan list, by phone or text.", does: "Patients find the clinic online or by phone, and many save a spot in line before they head over.", who: "Front desk and patient", tools: ["Phone", "Website", "Online check-in"], potential: "high" },
      { step: "Check-in and intake", stuck: "Patients fill in clipboards and staff re-key them.", ai: "Intake happens before the visit, and the answers arrive in your system without re-typing.", does: "The front desk confirms the patient's ID and insurance card and collects forms on their symptoms, health history and consent.", who: "Front desk and patient", tools: ["Paper forms", "Card scanner", "Health records system"], potential: "high" },
      { step: "Insurance and billing", stuck: "Coverage checks and coding questions hold up the line and the claims.", ai: "Eligibility runs at check-in and claims are prepared for a person to check before they go out.", does: "Staff check coverage and take the patient's share at the desk, then a biller turns the visit into a claim and sends it to the insurer.", who: "Front desk and medical biller", tools: ["Insurance portals", "Billing software", "Health records system"], potential: "medium" },
      { step: "After the visit", stuck: "Results calls and follow-up instructions depend on someone finding time.", ai: "Routine follow-up messages are drafted and queued for staff to approve and send.", does: "Patients leave with care instructions, and staff later share test results, send records to their regular doctor and check on how they are doing.", who: "Provider and medical assistant", tools: ["Phone", "Patient portal", "Health records system"], potential: "medium" },
    ],
    workflowNote: "Any step that touches patient information waits until a privacy program and signed agreements with every vendor are in place.",
  },
  {
    slug: "veterinary-clinics",
    hub: "healthcare-practices",
    group: "healthcare",
    name: "Veterinary Clinics",
    title: "Veterinary Clinics",
    metaDescription:
      "Where work gets stuck in a vet clinic, from the worried 9pm call to wellness reminders, and what AI can take on at each step.",
    hook: "Reminders that go out late. Refills piled up at close.",
    line:
      "Vaccine and wellness reminders depend on someone working down a list, and discharge notes, refills and check-in calls stack up at the end of every day.",
    search: "emergency vet near me",
    compared: false,
    workflow: [
      { step: "Calls and triage questions", stuck: "Worried owners call with questions while the front desk is checking in patients.", ai: "Calls get answered, and anything that sounds urgent goes straight to a person or your emergency clinic's number. The AI never judges how serious it is.", does: "Owners call about a sick pet, costs or refills, and a receptionist or vet tech decides who needs to come in and how soon.", who: "Receptionist, vet tech and pet owner", tools: ["Phone", "Practice software", "Text messages"], potential: "medium" },
      { step: "Booking", stuck: "Appointments, boarding and grooming get juggled on one phone line.", ai: "Owners book routine visits from a link or a text, and the desk sees them land.", does: "The desk finds a time with the right vet or service, notes the pet and the reason for the visit, and holds a kennel or surgery slot when needed.", who: "Receptionist and pet owner", tools: ["Phone", "Practice software", "Online booking"], potential: "high" },
      { step: "After the visit", stuck: "Discharge notes, refills and check-in calls pile up at the end of the day.", ai: "Routine follow-ups and refill requests are drafted for the team to approve.", does: "The owner pays and gets home care instructions and medicine at checkout, and later the team checks on the pet and handles refill requests.", who: "Vet, vet tech and receptionist", tools: ["Practice software", "Phone", "Text messages"], potential: "medium" },
      { step: "Reminders", stuck: "Vaccine and wellness reminders go out late or not at all.", ai: "Reminders go out on schedule for each pet, and replies turn into bookings.", does: "The clinic tracks when each pet is due for shots, checkups and preventive medicine, and lets the owner know so they can book.", who: "Receptionist", tools: ["Practice software", "Text messages", "Email"], potential: "high" },
    ],
  },
  {
    slug: "plumbing-companies",
    hub: "home-services",
    group: "home",
    name: "Plumbing Companies",
    title: "Plumbing Companies",
    metaDescription:
      "Where work gets stuck in a plumbing company, from the emergency call to the quote that never got followed up, and what AI can take on at each step.",
    hook: "The big quote waits for your evening.",
    line:
      "Water heater and repipe quotes get written at the kitchen table, paper tickets turn into invoices days later, and quotes that didn't close never get a follow-up.",
    search: "emergency plumber",
    compared: false,
    workflow: [
      { step: "The call comes in", stuck: "Emergency calls arrive while every plumber is under a sink.", ai: "An AI receptionist answers, says it's an AI, takes the details and passes emergencies to your on-call plumber.", does: "A customer calls about a leak, a clog or no hot water, and someone gets the address, the problem and whether water is running right now.", who: "Office staff and customer", tools: ["Phone", "Answering service", "Text messages"], potential: "high" },
      { step: "Dispatch", stuck: "Fitting emergencies around booked jobs happens by phone, one call at a time.", ai: "Jobs arrive sorted by urgency and area, with the open slots suggested from your schedule.", does: "The office picks which plumber goes to each job and when, puts urgent leaks first, and tells customers when to expect them.", who: "Dispatcher and plumber", tools: ["Field service software", "Phone", "Text messages"], potential: "medium" },
      { step: "Quotes", stuck: "Bigger quotes like water heaters and repipes wait for an evening at the kitchen table.", ai: "Photos and notes from the visit become a draft quote for a person to check and send.", does: "For bigger jobs, the plumber looks over the work on site and the owner prices parts and labor into a written quote.", who: "Plumber and owner", tools: ["Phone camera", "Field service software", "Paper forms"], potential: "medium" },
      { step: "Follow-up", stuck: "Quotes that didn't close get forgotten.", ai: "Open quotes get a timely follow-up, and replies come back to you.", does: "Someone calls or texts customers who got a quote but have not said yes yet, to answer their questions and win the job.", who: "Owner and office manager", tools: ["Phone", "Text messages", "Email"], potential: "high" },
      { step: "Invoice and payment", stuck: "Paper tickets turn into invoices days later.", ai: "The finished job becomes an invoice and a payment link the same day.", does: "The plumber writes up the work and parts used, the office turns it into a bill, and the customer pays by card or check.", who: "Plumber, office manager and customer", tools: ["Paper forms", "Accounting software", "Card reader"], potential: "high" },
    ],
  },
];

/**
 * The order everywhere (menus, cards, footer, sitemap): professional firms, then healthcare, then
 * logistics, then construction and home services (Blake, 15 Dec 2026; ecommerce came off 17 Dec 2026).
 */
const ORDER = [
  "accounting-firms",
  "tax-firms",
  "audit-firms",
  "law-firms",
  "insurance-agencies",
  "dental-clinics",
  "walk-in-clinics",
  "veterinary-clinics",
  "logistics-companies",
  "construction-companies",
  "hvac",
  "plumbing-companies",
];

export const INDUSTRIES: Industry[] = ORDER.map((slug) => {
  const industry = ENTRIES.find((i) => i.slug === slug);
  if (!industry) throw new Error(`No industry called ${slug}`);
  return industry;
});
if (INDUSTRIES.length !== ENTRIES.length) throw new Error("Every industry needs a place in ORDER");

export function industryBySlug(slug: string): Industry | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}

/** The trade pages whose blog and FAQ live on this hub, in menu order. */
export function tradesForHub(hub: string): Industry[] {
  return INDUSTRIES.filter((i) => i.hub === hub);
}
