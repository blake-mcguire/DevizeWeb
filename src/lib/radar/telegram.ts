import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Candidate } from "./pipeline";

/**
 * Sends the weekly digest to Blake on Telegram through a bot of its own. (Blake,
 * 2026-12-14: no Resend; a separate bot from the one that notifies him of leads.)
 * There is no new service: this is Telegram's Bot API, called with that bot's token.
 *
 * Settings, read on this Mac only and never committed (.env* is in .gitignore). The
 * RADAR_ prefix keeps them apart from the lead bot's settings, so the digest can never
 * go out through the wrong bot:
 *   RADAR_TELEGRAM_BOT_TOKEN  the digest bot's token, in DevizeWeb/.env.local
 *   RADAR_TELEGRAM_CHAT_ID    Blake's chat with it, in the same file.
 *                             `npm run radar:telegram` finds and saves it after he
 *                             sends the bot a first message.
 */

const MAX_MESSAGE = 3900; // Telegram allows 4096 characters; leave room.

export type TelegramSettings = { token: string; chatId: string };

function readEnvFile(file: string): Record<string, string> {
  if (!existsSync(file)) return {};
  const out: Record<string, string> = {};
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*(?:export\s+)?([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m) out[m[1]] = m[2].replace(/^(['"])(.*)\1$/, "$2");
  }
  return out;
}

export const TOKEN_KEY = "RADAR_TELEGRAM_BOT_TOKEN";
export const CHAT_KEY = "RADAR_TELEGRAM_CHAT_ID";

/** The token and chat, or what is missing. */
export function telegramSettings(root: string = process.cwd(), env: NodeJS.ProcessEnv = process.env): { settings: TelegramSettings | null; missing: string[] } {
  const local = readEnvFile(path.join(root, ".env.local"));
  const token = env[TOKEN_KEY] || local[TOKEN_KEY] || "";
  const chatId = env[CHAT_KEY] || local[CHAT_KEY] || "";
  const missing = [...(token ? [] : [TOKEN_KEY]), ...(chatId ? [] : [CHAT_KEY])];
  return { settings: missing.length ? null : { token, chatId }, missing };
}

function esc(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escAttr(text: string): string {
  return esc(text).replace(/"/g, "&quot;");
}

function section(title: string, items: Candidate[]): string[] {
  const head = `<b>${title}</b>${items.length ? "" : "\nNothing scored 6 or higher this week."}`;
  return [
    head,
    ...items.map(
      (c, i) =>
        `${i + 1}. <b><a href="${escAttr(c.link)}">${esc(c.title)}</a></b>\n${esc(c.summary)}\n<i>${esc(c.source)}</i>` +
        (c.angles ?? []).map((a) => `\n<b>Angle, ${esc(a.industry)}:</b> ${esc(a.idea)}`).join("")
    ),
  ];
}

/** The digest as Telegram messages (HTML): both sections, split so none is too long. */
export function telegramMessages(digest: { label: string; items: Candidate[]; frontier?: Candidate[] }, notes: string[] = []): string[] {
  const frontier = digest.frontier ?? [];
  const total = digest.items.length + frontier.length;
  const head = `<b>AI Radar: ${esc(digest.label)}</b>\n${
    total ? `${digest.items.length} ready to use, ${frontier.length} on the frontier.` : "No stories scored 6 or higher this week."
  }`;
  const blocks = [...section("READY TO USE", digest.items), ...section("ON THE FRONTIER", frontier)];
  const tail = [
    ...(notes.length ? [`<i>Notes: ${esc(notes.join(" "))}</i>`] : []),
    "Start a post from these on your Mac: npm run blog, then AI Radar.",
  ].join("\n\n");

  const messages: string[] = [];
  let current = head;
  for (const block of [...blocks, tail]) {
    const piece = block.length > MAX_MESSAGE ? `${block.slice(0, MAX_MESSAGE - 1)}…` : block;
    if (`${current}\n\n${piece}`.length > MAX_MESSAGE) {
      messages.push(current);
      current = piece;
    } else current = `${current}\n\n${piece}`;
  }
  messages.push(current);
  return messages;
}

async function call<T>(settings: TelegramSettings, method: string, body: unknown, fetchImpl: typeof fetch): Promise<T> {
  let res: Response;
  try {
    res = await fetchImpl(`https://api.telegram.org/bot${settings.token}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15_000),
    });
  } catch (error) {
    // Never let the token (it is in the URL) reach a log or a message.
    throw new Error(`couldn't reach Telegram (${(error as Error).message.split(settings.token).join("<token>")})`);
  }
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; description?: string; result?: T };
  if (!res.ok || !data.ok) throw new Error(`Telegram said ${res.status}: ${data.description ?? res.statusText}`);
  return data.result as T;
}

export async function sendTelegram(settings: TelegramSettings, messages: string[], fetchImpl: typeof fetch = fetch): Promise<void> {
  for (const text of messages) {
    await call(settings, "sendMessage", { chat_id: settings.chatId, text, parse_mode: "HTML", link_preview_options: { is_disabled: true } }, fetchImpl);
  }
}

/** Private chats that have messaged the bot recently, to find RADAR_TELEGRAM_CHAT_ID. */
export async function recentChats(token: string, fetchImpl: typeof fetch = fetch): Promise<{ id: string; name: string }[]> {
  type Update = { message?: { chat?: { id: number; type: string; first_name?: string; last_name?: string; username?: string } } };
  const updates = await call<Update[]>({ token, chatId: "" }, "getUpdates", { allowed_updates: ["message"] }, fetchImpl);
  const chats = new Map<string, string>();
  for (const u of updates) {
    const chat = u.message?.chat;
    if (chat?.type === "private") chats.set(String(chat.id), [chat.first_name, chat.last_name].filter(Boolean).join(" ") || chat.username || "");
  }
  return [...chats].map(([id, name]) => ({ id, name }));
}
