import { randomBytes } from "node:crypto";
import type { NextRequest } from "next/server";
import { afterResponse, sendAlert } from "@/lib/alert";
import { isoCompact, putJSON } from "@/lib/blob-store";
import { QUIZ_LEAD_ERRORS, leadAlertText, quizLeadRecord, validateQuizLead, type QuizLeadError } from "@/lib/quiz-lead";
import { allow, clientIp } from "@/lib/rate-limit";

/**
 * POST /api/quiz-lead  {name, company?, email, tel, answers, website?}
 *
 * The Bottleneck Finder's contact step. JSON in, JSON out: {ok: true, id}, or {error} with a
 * line written for the visitor. Writes quiz-leads/<iso>-<random>.json. The random part
 * keeps a lead from being found by counting through timestamps, as in /api/lead.
 * Then texts Blake (src/lib/alert.ts) once the answer has gone, even when the store failed,
 * so a lead is never lost to a storage fault.
 */

/** The hidden honeypot input. A bot that fills it is told it worked, and nothing is kept. */
const HONEYPOT = "website";

function fail(code: QuizLeadError, status: number) {
  return Response.json({ error: QUIZ_LEAD_ERRORS[code], code }, { status });
}

export async function POST(request: NextRequest) {
  if (!allow(`quiz-lead|${clientIp(request.headers)}`)) return fail("rate", 429);

  let body: Record<string, unknown> | null = null;
  try {
    const parsed: unknown = JSON.parse(await request.text());
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) body = parsed as Record<string, unknown>;
  } catch {
    body = null;
  }
  if (!body) return fail("answers", 400);

  const trap = body[HONEYPOT];
  if (typeof trap === "string" && trap.trim()) {
    console.log("[quiz-lead] honeypot filled, dropped");
    return Response.json({ ok: true });
  }

  const checked = validateQuizLead(body);
  if ("error" in checked) return fail(checked.error, 400);

  const now = new Date();
  const record = quizLeadRecord(checked.lead, now, request.headers.get("user-agent") ?? "");
  const id = `${isoCompact(now)}-${randomBytes(8).toString("hex")}`;
  const pathname = `quiz-leads/${id}.json`;
  try {
    await putJSON(pathname, record);
    console.log("[quiz-lead] stored", pathname);
  } catch (err) {
    // The visitor asked for their result and gave their details; losing the lead silently
    // is the worst outcome, so it goes to the server log and to Blake, and the visitor is
    // asked to retry.
    console.error("[quiz-lead] store failed", err instanceof Error ? err.message : err);
    console.log("[quiz-lead]", record);
    afterResponse(() => sendAlert(leadAlertText(record, id, false)));
    return fail("server", 503);
  }

  afterResponse(() => sendAlert(leadAlertText(record, id, true)));

  // The id lets the result page attach a call time to this lead (/api/quiz-lead/time).
  return Response.json({ ok: true, id });
}
