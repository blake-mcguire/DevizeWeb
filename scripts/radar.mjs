/**
 * The AI News Radar's commands, run by the weekly task in the Claude app
 * (radar/WEEKLY-TASK.md) and by hand if Blake wants a run now:
 *
 *   npm run radar:collect [-- --scheduled]
 *       Reads the feeds and writes radar/work/<date>.to-score.json for Claude.
 *   npm run radar:finish
 *       Reads Claude's radar/work/<date>.scores.json, writes the digest to
 *       radar/digests/<date>.md and .json, and sends it to Blake on Telegram.
 *   npm run radar:telegram
 *       Sends the latest digest to Telegram again, or, if the chat isn't set yet,
 *       finds it (message the digest bot first) and saves it to .env.local.
 *   npm run radar:snapshot
 *       Saves every feed's current items to radar/snapshots/feeds.json, so feeds that
 *       hold only a day or two are covered for the whole week. Run at 7am and 7pm by
 *       the launchd job ai.devize.radar-snapshot (radar/WEEKLY-TASK.md).
 *
 * They run from the site folder and touch only radar/ (and .env.local for the chat id).
 * They use the site's own TypeScript through tests/register.mjs, the loader the tests use.
 */
import { appendFileSync, existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { collectRadar, finishRadar, takeSnapshot } from "../src/lib/radar/run.ts";
import { CHAT_KEY, TOKEN_KEY, recentChats, sendTelegram, telegramMessages, telegramSettings } from "../src/lib/radar/telegram.ts";

const [command, ...args] = process.argv.slice(2);
const root = process.cwd();
const DIGESTS = path.join(root, "radar", "digests");

function printNotes(notes) {
  if (!notes.length) return;
  console.log("\nNotes:");
  for (const n of notes) console.log(`- ${n}`);
}

function latestDigest(date) {
  const files = existsSync(DIGESTS) ? readdirSync(DIGESTS).filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort() : [];
  const file = date ? `${date}.json` : files.at(-1);
  if (!file || !files.includes(file)) return null;
  return JSON.parse(readFileSync(path.join(DIGESTS, file), "utf8"));
}

function digestNotes(digest) {
  const failed = digest.feeds.filter((f) => !f.ok).map((f) => f.name);
  return [...(digest.scoringError ? [digest.scoringError] : []), ...(failed.length ? [`Feeds that failed: ${failed.join(", ")}.`] : [])];
}

/** Sends a digest; returns a line saying what happened. Never throws. */
async function deliver(digest) {
  const { settings, missing } = telegramSettings(root);
  if (!settings) return `Telegram: not sent (${missing.join(" and ")} not set up on this Mac; see radar/WEEKLY-TASK.md).`;
  try {
    await sendTelegram(settings, telegramMessages({ label: digest.window.label, items: digest.items, frontier: digest.frontier ?? [] }, digestNotes(digest)));
    return "Telegram: sent.";
  } catch (error) {
    return `Telegram: not sent (${error.message}).`;
  }
}

async function telegramCommand() {
  const { settings, missing } = telegramSettings(root);
  if (missing.includes(TOKEN_KEY)) {
    console.log(`No digest bot token on this Mac yet. Add a line ${TOKEN_KEY}=<the new bot's token> to the file .env.local in this folder, then run this again.`);
    process.exitCode = 1;
    return;
  }
  if (!settings) {
    const { settings: partial } = telegramSettings(root, { ...process.env, [CHAT_KEY]: "pending" });
    const chats = await recentChats(partial.token);
    if (chats.length === 1) {
      appendFileSync(path.join(root, ".env.local"), `${existsSync(path.join(root, ".env.local")) ? "\n" : ""}${CHAT_KEY}=${chats[0].id}\n`);
      console.log(`Found your chat${chats[0].name ? ` (${chats[0].name})` : ""} and saved it to .env.local. Run npm run radar:telegram again to send the latest digest.`);
    } else if (!chats.length) {
      console.log("The bot hasn't had a message yet. Open your bot in Telegram, send it any message (for example: hi), then run this again.");
      process.exitCode = 1;
    } else {
      console.log(`Several people have messaged the bot. Add the right one to .env.local as ${CHAT_KEY}=<id>:`);
      for (const c of chats) console.log(`- ${c.id} ${c.name}`);
      process.exitCode = 1;
    }
    return;
  }
  const digest = latestDigest(args.find((a) => /^\d{4}-\d{2}-\d{2}$/.test(a)));
  if (!digest) {
    console.log("No digest yet to send.");
    process.exitCode = 1;
    return;
  }
  const line = await deliver(digest);
  console.log(`${digest.date}: ${line}`);
  if (!line.endsWith("sent.")) process.exitCode = 1;
}

try {
  if (command === "collect") {
    const r = await collectRadar({ trigger: args.includes("--scheduled") ? "scheduled" : "manual" });
    console.log(`Radar for ${r.date}: ${r.candidates} stories in the window from ${r.feedsOk} feeds.`);
    console.log(`Stories for Claude to score: ${r.toScore}`);
    console.log(`Read:  ${r.toScoreFile}`);
    console.log(`Write: ${r.scoresFile}`);
    printNotes(r.warnings);
  } else if (command === "finish") {
    const r = await finishRadar({ date: args.find((a) => /^\d{4}-\d{2}-\d{2}$/.test(a)) });
    console.log(`Digest saved: ${r.digestFile} (${r.items} ready to use, ${r.frontier} on the frontier, from ${r.candidates} stories).`);
    console.log(await deliver(latestDigest(r.date)));
    printNotes(r.warnings);
    console.log(`\n${r.markdown}`);
  } else if (command === "telegram") {
    await telegramCommand();
  } else if (command === "snapshot") {
    const r = await takeSnapshot();
    const failed = r.failed.length ? ` Failed this time (their saved items are kept): ${r.failed.join(", ")}.` : "";
    console.log(`${new Date().toISOString()} Snapshot saved: ${r.added} new items from ${r.feeds} feeds, ${r.saved} saved in all.${failed}`);
  } else {
    console.error("Use: npm run radar:collect, npm run radar:finish, npm run radar:telegram, or npm run radar:snapshot");
    process.exitCode = 2;
  }
} catch (error) {
  console.error(`The radar stopped: ${error.message}`);
  process.exitCode = 1;
}
