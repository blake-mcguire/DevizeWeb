import "server-only";
import { after } from "next/server";

/**
 * A text to Blake's phone by Telegram, sent by the site itself (30 Nov 2026). The quiz result
 * promises a call, sometimes "as soon as possible today", so a lead has to reach him within
 * seconds, whether or not the Mac that runs the audit pipeline is awake.
 *
 * It's the same bot and chat the audit pipeline texts from (Devize Audit Scraper, alerts.py):
 * set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in the Vercel project to the values in that
 * repo's .env. Neither set: nothing is sent, and every lead logs an error saying so.
 * TELEGRAM_API_BASE is for tests only (a local stand-in for Telegram, like AUTOCALLS_API_BASE).
 *
 * The token is part of the URL, so nothing here logs a URL or an exception's message. Log lines
 * give the outcome, never the text, which holds a lead's name and number. It never throws.
 *
 * A local run on the mock store (BLOB_MOCK_DIR, under next dev) never reaches the real
 * Telegram: it prints the text to the dev server's log instead, so a rehearsal texts nobody.
 */

export type AlertResult = "sent" | "printed" | "unconfigured" | "failed";

const TELEGRAM = "https://api.telegram.org";
/** Telegram's limit for one message. */
const MAX_CHARS = 4096;
/** One retry, a second apart, for a hiccup (no answer, a 429 or a 5xx). A refusal isn't retried. */
const TRIES = 2;
const GAP_MS = 1_000;
const TIMEOUT_MS = 8_000;

function rehearsal(): boolean {
  return process.env.NODE_ENV !== "production" && !process.env.VERCEL && !!process.env.BLOB_MOCK_DIR?.trim();
}

type Try = "sent" | "retry" | "refused";

async function tryOnce(base: string, token: string, chat: string, text: string): Promise<Try> {
  try {
    const res = await fetch(`${base}/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const data = (await res.json().catch(() => null)) as { ok?: unknown; description?: unknown } | null;
    if (res.ok && data?.ok === true) return "sent";
    // Telegram's own description ("Bad Request: chat not found") names the fault and never the token.
    const why = typeof data?.description === "string" ? `: ${data.description.slice(0, 160)}` : "";
    console.error(`[alert] Telegram answered ${res.status}${why}`);
    return res.status === 429 || res.status >= 500 ? "retry" : "refused";
  } catch (err) {
    console.error(`[alert] Telegram not reached (${err instanceof Error ? err.name : "unknown error"})`);
    return "retry";
  }
}

/** Sends one text. Resolves to what happened; never throws. */
export async function sendAlert(text: string): Promise<AlertResult> {
  try {
    // Plain text (no parse_mode), so nothing in a lead's answers can turn into markup.
    const body = text.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, " ").slice(0, MAX_CHARS);
    const base = process.env.TELEGRAM_API_BASE?.trim() || TELEGRAM;
    if (rehearsal() && base === TELEGRAM) {
      console.log(`[alert] not sent (a local run on the mock store):\n${body}`);
      return "printed";
    }
    const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
    const chat = process.env.TELEGRAM_CHAT_ID?.trim();
    if (!token || !chat) {
      console.error("[alert] TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set, so nobody was alerted");
      return "unconfigured";
    }
    for (let n = 1; n <= TRIES; n++) {
      const result = await tryOnce(base, token, chat, body);
      if (result === "sent") {
        console.log("[alert] sent");
        return "sent";
      }
      if (result === "refused") break;
      if (n < TRIES) await new Promise((resolve) => setTimeout(resolve, GAP_MS));
    }
    console.error("[alert] not delivered");
    return "failed";
  } catch {
    console.error("[alert] not delivered");
    return "failed";
  }
}

/**
 * Runs a task once the response has gone (Next's after(), which keeps a Vercel function alive
 * for it), so the visitor never waits on Telegram. Outside a request (the route tests) it just
 * starts the task.
 */
export function afterResponse(task: () => Promise<unknown>): void {
  try {
    after(task);
  } catch {
    void task();
  }
}
