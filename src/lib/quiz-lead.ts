/**
 * The contact step of the Bottleneck Finder (Blake, 30 Nov 2026: "we do want to collect
 * their email and phone number"). Pure functions, shared by the quiz page and
 * /api/quiz-lead, and tested in tests/quiz.test.mjs.
 *
 * The server never trusts the browser's score: it re-scores from the answers.
 *
 * Each lead and each call time texts Blake by Telegram the moment it's stored (src/lib/alert.ts;
 * the texts are leadAlertText and callTimeAlertText below). TODO(Blake): set TELEGRAM_BOT_TOKEN
 * and TELEGRAM_CHAT_ID in the Vercel project, or nothing is sent. And counsel should read
 * QUIZ_CONSENT, and /sms-consent should list this form as a second way people opt in, before
 * carrier registration relies on it.
 */
import { cleanName, usMobileE164 } from "@/lib/audit-validate";
import { OFFER } from "@/lib/offer-copy";
import { CATEGORIES, CONSTRAINTS, questionsFor, scoreQuiz, type QuizAnswers, type SubId } from "@/lib/quiz";

/** Under the button. The same wording the /a/ audit pages use, about the result instead. */
export const QUIZ_CONSENT =
  "By sending this, you agree that Blake McGuire from Devize may call or text you about your result. Message and data rates may apply; reply STOP to opt out of texts.";

export const QUIZ_LEAD_ERRORS = {
  name: "Please enter your name.",
  email: "Please enter a valid email address.",
  tel: "Please enter a US mobile number, like (555) 123-4567.",
  answers: "Something went wrong with your answers. Please start the quiz again.",
  rate: "Too many tries. Please wait a minute and try again.",
  server: "We couldn't save that. Please try again.",
} as const;

export type QuizLeadError = keyof typeof QUIZ_LEAD_ERRORS;

export type QuizLead = {
  name: string;
  company?: string;
  email: string;
  tel: string;
  answers: QuizAnswers;
  /** The constraint the owner picked after "not quite", if they did. */
  pick?: SubId;
};

/** A stored lead's id: the file name under quiz-leads/, without .json. */
export const LEAD_ID_RE = /^\d{8}T\d{6}Z-[0-9a-f]{16}$/;

/**
 * When an owner can choose to be called after the quiz. They're windows, not booked slots:
 * we call in that window to set a time for the Bottleneck Map and send a calendar invite.
 */
export const CALL_SLOTS = ["As soon as possible today", "Tomorrow morning", "Tomorrow afternoon", "Later this week"] as const;

export type CallSlot = (typeof CALL_SLOTS)[number];

export function validCallSlot(input: unknown): input is CallSlot {
  return typeof input === "string" && (CALL_SLOTS as readonly string[]).includes(input);
}

export function validEmail(email: string): boolean {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Every question on the owner's branch answered, each with an index that exists. */
export function validAnswers(input: unknown): QuizAnswers | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const raw = input as Record<string, unknown>;
  if (raw.branch !== 0 && raw.branch !== 1) return null;
  const answers: QuizAnswers = { branch: raw.branch };
  for (const q of questionsFor(answers)) {
    const v = raw[q.id];
    if (typeof v !== "number" || !Number.isInteger(v) || v < 0 || v >= q.options.length) return null;
    answers[q.id] = v;
  }
  return answers;
}

export function validateQuizLead(body: Record<string, unknown>): { lead: QuizLead } | { error: QuizLeadError } {
  const name = cleanName(body.name);
  if (!name) return { error: "name" };
  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!validEmail(email)) return { error: "email" };
  const tel = usMobileE164(body.tel);
  if (!tel) return { error: "tel" };
  const answers = validAnswers(body.answers);
  if (!answers) return { error: "answers" };
  const company = typeof body.company === "string" && body.company.trim() ? body.company.trim().slice(0, 120) : undefined;
  const pick = typeof body.pick === "string" && Object.hasOwn(CONSTRAINTS, body.pick) ? (body.pick as SubId) : undefined;
  return { lead: { name, email, tel, answers, ...(company ? { company } : {}), ...(pick ? { pick } : {}) } };
}

export type QuizLeadRecord = ReturnType<typeof quizLeadRecord>;

/** What gets stored: the contact, every answer as words, and the result. */
export function quizLeadRecord(lead: QuizLead, at: Date, userAgent: string) {
  const score = scoreQuiz(lead.answers, lead.pick);
  return {
    v: 2,
    kind: "bottleneck-quiz",
    name: lead.name,
    ...(lead.company ? { company: lead.company } : {}),
    email: lead.email,
    tel: lead.tel,
    consent: QUIZ_CONSENT,
    answers: Object.fromEntries(questionsFor(lead.answers).map((q) => [q.id, q.options[lead.answers[q.id]].label])),
    result: {
      outcome: score.outcome.label,
      chose: score.chosen ? CATEGORIES[score.chosen].name : null,
      category: CATEGORIES[score.category].name,
      constraint: CONSTRAINTS[score.primary].name,
      next: score.secondary ? CONSTRAINTS[score.secondary].name : null,
      mismatch: score.mismatch?.why ?? null,
      confirmed: !score.picked,
      fit: score.fit,
    },
    received_at: at.toISOString(),
    user_agent: userAgent.slice(0, 400),
  };
}

// ---- The texts to Blake (src/lib/alert.ts sends them) ----------------------------------------

/**
 * The text sent the moment a quiz lead comes in: who, the number first so it's one tap, what
 * the quiz found and whether they're our size. `stored` false means the store failed and this
 * text is the only copy of the lead.
 */
export function leadAlertText(record: QuizLeadRecord, id: string, stored: boolean): string {
  const r = record.result;
  const a = record.answers;
  const lines = [
    `New quiz lead: ${record.company ? `${record.name}, ${record.company}` : record.name}`,
    `${record.tel} · ${record.email}`,
    `Constraint: ${r.constraint} (${r.category})`,
    `Goal: ${r.outcome}`,
    `${r.fit ? "Fit" : "Under our usual size"}: ${a.trade}, ${a.team} people, ${a.revenue} a month`,
    r.confirmed ? "They agreed with the diagnosis." : `They picked this themselves after "not quite".`,
  ];
  if (r.mismatch) lines.push(`Heads up: they chose ${r.chose}. ${r.mismatch}`);
  lines.push("No call time yet. You'll get another text if they pick one.");
  lines.push(stored ? `quiz-leads/${id}.json` : "NOT SAVED (the store failed), so this text is the only copy.");
  return lines.join("\n");
}

/** What the call-time text needs from a stored lead, read back from the store. */
export type LeadContact = { name: string; company?: string; tel: string; email: string; constraint?: string };

/** The contact details from a stored lead, or null when it isn't one. */
export function leadContact(doc: unknown): LeadContact | null {
  if (!doc || typeof doc !== "object") return null;
  const d = doc as Record<string, unknown>;
  if (typeof d.name !== "string" || typeof d.tel !== "string" || typeof d.email !== "string") return null;
  const result = d.result && typeof d.result === "object" ? (d.result as Record<string, unknown>) : {};
  return {
    name: d.name,
    tel: d.tel,
    email: d.email,
    ...(typeof d.company === "string" ? { company: d.company } : {}),
    ...(typeof result.constraint === "string" ? { constraint: result.constraint } : {}),
  };
}

/** The text sent when an owner picks when we should call. */
export function callTimeAlertText(slot: CallSlot, id: string, lead: LeadContact | null): string {
  const when = slot.charAt(0).toLowerCase() + slot.slice(1);
  if (!lead) return `A quiz lead wants a call ${when}.\nquiz-leads/${id}.json (it couldn't be read just now)`;
  const lines = [`Call ${lead.company ? `${lead.name}, ${lead.company}` : lead.name}: ${when}`, lead.tel];
  if (lead.constraint) lines.push(`Constraint: ${lead.constraint}`);
  lines.push(`Set a time for the ${OFFER.name}, then send the invite to ${lead.email}.`);
  return lines.join("\n");
}
