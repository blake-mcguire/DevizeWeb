import type { NextRequest } from "next/server";
import { afterResponse, sendAlert } from "@/lib/alert";
import { getJSON, putJSON, stat } from "@/lib/blob-store";
import { LEAD_ID_RE, callTimeAlertText, leadContact, validCallSlot } from "@/lib/quiz-lead";
import { allow, clientIp } from "@/lib/rate-limit";

/**
 * POST /api/quiz-lead/time  {id, slot}
 *
 * When an owner wants us to call, picked on the quiz result (we call then to set a time
 * for the Bottleneck Map and send a calendar invite). Writes quiz-times/<id>.json beside the lead in
 * quiz-leads/<id>.json, only when that lead exists. JSON out: {ok: true} or {error}.
 * Then texts Blake who to call and when (src/lib/alert.ts), once the answer has gone.
 */
export async function POST(request: NextRequest) {
  if (!allow(`quiz-time|${clientIp(request.headers)}`)) {
    return Response.json({ error: "Too many tries. Please wait a minute and try again." }, { status: 429 });
  }

  let body: Record<string, unknown> | null = null;
  try {
    const parsed: unknown = JSON.parse(await request.text());
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) body = parsed as Record<string, unknown>;
  } catch {
    body = null;
  }
  const id = typeof body?.id === "string" ? body.id : "";
  const slot = body?.slot;
  if (!LEAD_ID_RE.test(id) || !validCallSlot(slot)) {
    return Response.json({ error: "Please pick one of the times." }, { status: 400 });
  }

  try {
    if (!(await stat(`quiz-leads/${id}.json`))) {
      return Response.json({ error: "We couldn't find your result. Please email us instead." }, { status: 404 });
    }
    await putJSON(`quiz-times/${id}.json`, { v: 1, id, slot, received_at: new Date().toISOString() });
    console.log("[quiz-time] stored", id, slot);
  } catch (err) {
    console.error("[quiz-time] store failed", err instanceof Error ? err.message : err);
    return Response.json({ error: "We couldn't save that. Please try again, or email us." }, { status: 503 });
  }

  afterResponse(async () => {
    let lead = null;
    try {
      lead = leadContact(await getJSON(`quiz-leads/${id}.json`));
    } catch (err) {
      console.error("[quiz-time] lead not read for the alert", err instanceof Error ? err.message : err);
    }
    await sendAlert(callTimeAlertText(slot, id, lead));
  });

  return Response.json({ ok: true });
}
