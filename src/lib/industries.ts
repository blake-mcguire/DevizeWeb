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
 * TODO(Blake): all of the wording on these six pages is draft, for you to read.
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
};

export type WorkflowStep = { step: string; stuck: string; ai: string };

export const INDUSTRIES: Industry[] = [
  {
    slug: "hvac",
    hub: "home-services",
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
      { step: "The call comes in", stuck: "Calls land while every tech and the office are busy, and after hours they roll to voicemail.", ai: "An AI receptionist answers, says it's an AI, takes the details and hands urgent calls to your on-call tech." },
      { step: "Booking and dispatch", stuck: "Someone has to match the job to a tech, a truck and a time slot, usually by phone and memory.", ai: "Jobs arrive already sorted by type, area and urgency, with open slots suggested from your schedule." },
      { step: "Diagnosis and quote", stuck: "Replacement quotes wait until the tech or owner has time to write them up at night.", ai: "Notes and photos from the visit become a draft quote for a person to check and send the same day." },
      { step: "Invoice and payment", stuck: "Tickets pile up on the dash and invoices go out days late.", ai: "The finished job becomes an invoice and a payment link, and late ones get a reminder." },
      { step: "Maintenance and follow-up", stuck: "Tune-up reminders and plan renewals depend on someone working down a list.", ai: "Reminders go out on schedule to customers who opted in, and replies land as bookings." },
    ],
  },
  {
    slug: "dental-clinics",
    hub: "healthcare-practices",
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
      { step: "Calls and new-patient intake", stuck: "The front desk answers phones while checking in the patient standing in front of them.", ai: "Overflow and after-hours calls get answered, and new-patient details are taken before the first visit." },
      { step: "Insurance checks", stuck: "Verifying each patient's plan by phone or portal eats hours before every clinic day.", ai: "Eligibility checks run ahead of the schedule and flag only the ones a person needs to look at." },
      { step: "Scheduling and confirmations", stuck: "Open chairs from cancellations rarely get filled in time.", ai: "Confirmations and a short-notice list fill cancelled slots without someone dialling through names." },
      { step: "Treatment plans", stuck: "Accepted-in-principle treatment stalls when nobody follows up on the plan.", ai: "Unscheduled treatment surfaces as a daily list with a drafted message for the team to send." },
      { step: "Recall and reviews", stuck: "Six-month recalls and review requests slip when the desk is busy.", ai: "Recall reminders and review requests go out on schedule, the same way for every patient." },
    ],
    workflowNote: "Any step that touches patient information waits until a privacy program and signed agreements with every vendor are in place.",
  },
  {
    slug: "law-firms",
    hub: "law-firms",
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
      { step: "First contact", stuck: "Potential clients call once, at odd hours, and rarely leave a message.", ai: "Every call and form gets a reply that says it's an AI and not a lawyer, and takes facts only." },
      { step: "Intake and conflict check", stuck: "Paralegals re-type the same facts from calls and forms into the case system.", ai: "Intake answers land in your system as a structured record, ready for a person's conflict check." },
      { step: "Consultation booking", stuck: "Back-and-forth over times loses people who are deciding quietly.", ai: "Qualified leads get a booking link to the attorney's open times straight away." },
      { step: "Document preparation", stuck: "First drafts of routine documents take attorney hours that could be billed elsewhere.", ai: "Drafts are assembled from your own templates for an attorney to review and sign off." },
      { step: "Client updates and billing", stuck: "Clients call for status, and time entries get reconstructed at month's end.", ai: "Routine status updates and draft time entries are prepared for a person to approve." },
    ],
    workflowNote: "Nothing here gives legal advice, and nothing goes live without your written sign-off and your bar's rules on AI and client confidentiality.",
  },
  {
    slug: "walk-in-clinics",
    hub: "healthcare-practices",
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
      { step: "Before they arrive", stuck: "Staff field the same calls all day: are you open, how long is the wait, do you take my plan.", ai: "Those questions get answered from your live hours, wait and plan list, by phone or text." },
      { step: "Check-in and intake", stuck: "Patients fill in clipboards and staff re-key them.", ai: "Intake happens before the visit, and the answers arrive in your system without re-typing." },
      { step: "Insurance and billing", stuck: "Coverage checks and coding questions hold up the line and the claims.", ai: "Eligibility runs at check-in and claims are prepared for a person to check before they go out." },
      { step: "After the visit", stuck: "Results calls and follow-up instructions depend on someone finding time.", ai: "Routine follow-up messages are drafted and queued for staff to approve and send." },
    ],
    workflowNote: "Any step that touches patient information waits until a privacy program and signed agreements with every vendor are in place.",
  },
  {
    slug: "veterinary-clinics",
    hub: "healthcare-practices",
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
      { step: "Calls and triage questions", stuck: "Worried owners call with questions while the front desk is checking in patients.", ai: "Calls get answered, and anything that sounds urgent goes straight to a person or your emergency clinic's number. The AI never judges how serious it is." },
      { step: "Booking", stuck: "Appointments, boarding and grooming get juggled on one phone line.", ai: "Owners book routine visits from a link or a text, and the desk sees them land." },
      { step: "Reminders", stuck: "Vaccine and wellness reminders go out late or not at all.", ai: "Reminders go out on schedule for each pet, and replies turn into bookings." },
      { step: "After the visit", stuck: "Discharge notes, refills and check-in calls pile up at the end of the day.", ai: "Routine follow-ups and refill requests are drafted for the team to approve." },
    ],
  },
  {
    slug: "plumbing-companies",
    hub: "home-services",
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
      { step: "The call comes in", stuck: "Emergency calls arrive while every plumber is under a sink.", ai: "An AI receptionist answers, says it's an AI, takes the details and passes emergencies to your on-call plumber." },
      { step: "Dispatch", stuck: "Fitting emergencies around booked jobs happens by phone, one call at a time.", ai: "Jobs arrive sorted by urgency and area, with the open slots suggested from your schedule." },
      { step: "Quotes", stuck: "Bigger quotes like water heaters and repipes wait for an evening at the kitchen table.", ai: "Photos and notes from the visit become a draft quote for a person to check and send." },
      { step: "Invoice and payment", stuck: "Paper tickets turn into invoices days later.", ai: "The finished job becomes an invoice and a payment link the same day." },
      { step: "Follow-up", stuck: "Quotes that didn't close get forgotten.", ai: "Open quotes get a timely follow-up, and replies come back to you." },
    ],
  },
];

export function industryBySlug(slug: string): Industry | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}

/** The trade pages whose blog and FAQ live on this hub, in menu order. */
export function tradesForHub(hub: string): Industry[] {
  return INDUSTRIES.filter((i) => i.hub === hub);
}
