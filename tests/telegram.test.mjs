/**
 * The radar's Telegram delivery (src/lib/radar/telegram.ts): the digest bot's settings,
 * the message text (escaped, split under Telegram's limit), the request it sends, and
 * that the bot token never shows up in an error. A fake fetch stands in for Telegram.
 */
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { recentChats, sendTelegram, telegramMessages, telegramSettings } from "../src/lib/radar/telegram.ts";

const item = (n, over = {}) => ({
  title: `Story ${n} <b>&</b>`,
  link: `https://a.test/${n}?x=1&y="2"`,
  summary: `Summary ${n}.`,
  source: "OpenAI News",
  ...over,
});

test("settings come from .env.local with the RADAR_ prefix only", () => {
  const root = mkdtempSync(path.join(os.tmpdir(), "tg-"));
  // The lead bot's settings in the shell must not be picked up.
  const shell = { TELEGRAM_BOT_TOKEN: "lead-bot", TELEGRAM_CHAT_ID: "1" };
  assert.deepEqual(telegramSettings(root, shell).missing, ["RADAR_TELEGRAM_BOT_TOKEN", "RADAR_TELEGRAM_CHAT_ID"]);
  writeFileSync(path.join(root, ".env.local"), 'OTHER=1\nRADAR_TELEGRAM_BOT_TOKEN="123:abc"\nRADAR_TELEGRAM_CHAT_ID=42\n');
  assert.deepEqual(telegramSettings(root, shell).settings, { token: "123:abc", chatId: "42" });
});

test("the message has both sections, escapes HTML, numbers the stories and adds notes", () => {
  const [text] = telegramMessages(
    { label: "Dec 7 to Dec 14, 2026", items: [item(1), item(2)], frontier: [item(3, { title: "A paper", source: "Import AI" })] },
    ["Feeds that failed: Search Engine Land."]
  );
  assert.match(text, /^<b>AI Radar: Dec 7 to Dec 14, 2026<\/b>\n2 ready to use, 1 on the frontier\./);
  assert.match(text, /<b>READY TO USE<\/b>[\s\S]*<b>ON THE FRONTIER<\/b>\n\n1\. <b><a href="https:\/\/a\.test\/3[^"]*">A paper<\/a><\/b>\nSummary 3\.\n<i>Import AI<\/i>/);
  assert.match(text, /1\. <b><a href="https:\/\/a\.test\/1\?x=1&amp;y=&quot;2&quot;">Story 1 &lt;b&gt;&amp;&lt;\/b&gt;<\/a><\/b>\nSummary 1\.\n<i>OpenAI News<\/i>/);
  assert.match(text, /<i>Notes: Feeds that failed: Search Engine Land\.<\/i>/);
  assert.equal(telegramMessages({ label: "x", items: [] })[0].includes("No stories scored 6 or higher"), true);
  assert.match(telegramMessages({ label: "x", items: [item(1)] })[0], /<b>ON THE FRONTIER<\/b>\nNothing scored 6 or higher this week\./);
});

test("a long digest is split into messages under Telegram's limit", () => {
  const items = Array.from({ length: 20 }, (_, i) => item(i + 1, { summary: "word ".repeat(80) }));
  const messages = telegramMessages({ label: "x", items });
  assert.ok(messages.length > 1);
  for (const m of messages) assert.ok(m.length <= 3900, `message of ${m.length}`);
  assert.equal(messages.join("\n\n").match(/^\d+\. /gm).length, 20, "every story is sent once");
});

test("sending posts each message to the bot, and errors never show the token", async () => {
  const calls = [];
  const ok = async (url, init) => {
    calls.push({ url, body: JSON.parse(init.body) });
    return new Response(JSON.stringify({ ok: true, result: {} }), { status: 200 });
  };
  await sendTelegram({ token: "123:secret", chatId: "42" }, ["one", "two"], ok);
  assert.equal(calls.length, 2);
  assert.equal(calls[0].url, "https://api.telegram.org/bot123:secret/sendMessage");
  assert.deepEqual(calls[0].body, { chat_id: "42", text: "one", parse_mode: "HTML", link_preview_options: { is_disabled: true } });

  const refused = async () => new Response(JSON.stringify({ ok: false, description: "Forbidden: bot was blocked by the user" }), { status: 403 });
  await assert.rejects(sendTelegram({ token: "123:secret", chatId: "42" }, ["x"], refused), /403: Forbidden/);
  const down = async (url) => {
    throw new Error(`connect failed for ${url}`);
  };
  await assert.rejects(sendTelegram({ token: "123:secret", chatId: "42" }, ["x"], down), (error) => !error.message.includes("secret"));
});

test("finding the chat lists private chats that messaged the bot", async () => {
  const fake = async () =>
    new Response(
      JSON.stringify({
        ok: true,
        result: [
          { message: { chat: { id: 42, type: "private", first_name: "Blake", last_name: "McGuire" } } },
          { message: { chat: { id: 42, type: "private", first_name: "Blake" } } },
          { message: { chat: { id: -100, type: "group", title: "Leads" } } },
        ],
      }),
      { status: 200 }
    );
  assert.deepEqual(await recentChats("123:abc", fake), [{ id: "42", name: "Blake" }]);
});
