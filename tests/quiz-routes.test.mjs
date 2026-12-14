/**
 * The quiz's two routes (/api/quiz-lead and /api/quiz-lead/time) and the texts they send Blake
 * (src/lib/alert.ts), run in-process against a blob mock directory and a small local stand-in
 * for Telegram. No request leaves this machine: a tripwire on fetch fails the run if one tries.
 * Run with: npm test
 */
import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { after, before, beforeEach, test } from "node:test";
import { question } from "../src/lib/quiz.ts";

const TOKEN = "123456:test-token-never-a-real-one";
const CHAT = "42";

process.env.NODE_ENV = "test";
for (const name of ["BLOB_READ_WRITE_TOKEN", "BLOB_STORE_ID", "VERCEL_BLOB_API_URL", "VERCEL"]) delete process.env[name];

// ---- the stand-in Telegram ----------------------------------------------------------------------

const tg = { calls: [], answers: [], port: 0 };
const server = http.createServer((req, res) => {
  let body = "";
  req.on("data", (chunk) => (body += chunk));
  req.on("end", () => {
    tg.calls.push({ method: req.method, url: req.url, body: JSON.parse(body || "{}") });
    const next = tg.answers.shift() ?? { status: 200, body: { ok: true, result: { message_id: 1 } } };
    res.writeHead(next.status, { "content-type": "application/json" });
    res.end(JSON.stringify(next.body));
  });
});

// ---- the tripwire ---------------------------------------------------------------------------------

const realFetch = globalThis.fetch;
const tripped = [];
globalThis.fetch = (input, init) => {
  const url = new URL(typeof input === "string" || input instanceof URL ? input : input.url);
  if (url.hostname !== "127.0.0.1") {
    tripped.push(url.host);
    throw new Error(`tripwire: a test tried to reach ${url.host}`);
  }
  return realFetch(input, init);
};

// ---- the store and the routes -----------------------------------------------------------------

let root;
let store;
let lead;
let time;

function configure() {
  process.env.TELEGRAM_API_BASE = `http://127.0.0.1:${tg.port}`;
  process.env.TELEGRAM_BOT_TOKEN = TOKEN;
  process.env.TELEGRAM_CHAT_ID = CHAT;
}

before(async () => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  tg.port = server.address().port;
  root = await mkdtemp(path.join(os.tmpdir(), "quiz-routes-"));
  process.env.BLOB_MOCK_DIR = path.join(root, "unset");
  const blobStore = await import("../src/lib/blob-store.ts");
  assert.equal(blobStore.isMock(), true, "the routes must run on the mock directory, never on a real store");
  ({ POST: lead } = await import("../src/app/api/quiz-lead/route.ts"));
  ({ POST: time } = await import("../src/app/api/quiz-lead/time/route.ts"));
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
  await rm(root, { recursive: true, force: true });
  assert.deepEqual(tripped, [], "no request may leave this machine");
});

let n = 0;
beforeEach(async () => {
  store = path.join(root, `store-${++n}`);
  await mkdir(store, { recursive: true });
  process.env.BLOB_MOCK_DIR = store;
  configure();
  tg.calls.length = 0;
  tg.answers.length = 0;
});

let caller = 0;
function post(handler, url, body) {
  return handler(
    new Request(`http://localhost${url}`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": `10.2.${++caller >> 8}.${caller & 255}` },
      body: JSON.stringify(body),
    }),
  );
}

/** Waits for the stand-in to have `count` texts (the routes send after answering), then a beat more for any extra. */
async function texts(count, ms = 3000) {
  const end = Date.now() + ms;
  while (tg.calls.length < count && Date.now() < end) await new Promise((r) => setTimeout(r, 20));
  await new Promise((r) => setTimeout(r, 150));
  return tg.calls;
}

async function under(prefix) {
  try {
    return (await readdir(path.join(store, prefix))).filter((name) => name.endsWith(".json")).sort();
  } catch {
    return [];
  }
}

const pick = (id, label) => question(id).options.findIndex((o) => o.label === label);
const answers = {
  trade: pick("trade", "HVAC"),
  team: pick("team", "5 to 10"),
  outcome: 0,
  branch: 0,
  focusGrowth: 0,
  speed: 0,
  leadSource: 0,
  followUp: 0,
  closeRate: 0,
  pastCustomers: 0,
  capacity: 0,
  revenue: pick("revenue", "$150k to $500k"),
};
const contact = { name: "Test Owner", company: "Acme Air", email: "owner@example.com", tel: "(512) 867-5309", answers };

// ---- /api/quiz-lead ---------------------------------------------------------------------------------

test("a quiz lead is stored, answered at once, and texts Blake once with the number and the constraint", async () => {
  const res = await post(lead, "/api/quiz-lead", contact);
  assert.equal(res.status, 200);
  const { ok, id } = await res.json();
  assert.equal(ok, true);
  assert.deepEqual(await under("quiz-leads"), [`${id}.json`]);

  const calls = await texts(1);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, `/bot${TOKEN}/sendMessage`);
  assert.equal(calls[0].body.chat_id, CHAT);
  assert.equal(calls[0].body.parse_mode, undefined, "plain text, so nothing in an answer becomes markup");
  const text = calls[0].body.text;
  assert.match(text, /^New quiz lead: Test Owner, Acme Air\n\+15128675309 · owner@example\.com\nConstraint: /);
  assert.ok(text.endsWith(`quiz-leads/${id}.json`));
});

test("a bot in the honeypot, or a broken form, texts nobody", async () => {
  assert.equal((await post(lead, "/api/quiz-lead", { ...contact, website: "http://spam.example" })).status, 200);
  assert.equal((await post(lead, "/api/quiz-lead", { ...contact, email: "nope" })).status, 400);
  assert.equal((await texts(0)).length, 0);
  assert.deepEqual(await under("quiz-leads"), []);
});

test("without the Telegram settings the lead is still stored and the visitor still gets their result", async () => {
  delete process.env.TELEGRAM_BOT_TOKEN;
  delete process.env.TELEGRAM_CHAT_ID;
  const res = await post(lead, "/api/quiz-lead", contact);
  assert.equal(res.status, 200);
  assert.equal((await texts(0)).length, 0);
  assert.equal((await under("quiz-leads")).length, 1);
});

test("a Telegram hiccup is tried once more; a refusal is not", async () => {
  tg.answers.push({ status: 502, body: { ok: false, description: "Bad Gateway" } });
  await post(lead, "/api/quiz-lead", contact);
  assert.equal((await texts(2)).length, 2, "a 502 then a success");

  tg.calls.length = 0;
  tg.answers.push({ status: 400, body: { ok: false, description: "Bad Request: chat not found" } });
  await post(lead, "/api/quiz-lead", contact);
  assert.equal((await texts(1, 1500)).length, 1, "a 400 is not retried");
});

test("a local run on the mock store never texts the real Telegram, whatever the settings say", async () => {
  delete process.env.TELEGRAM_API_BASE;
  const res = await post(lead, "/api/quiz-lead", contact);
  assert.equal(res.status, 200);
  assert.equal((await texts(0)).length, 0);
  // The tripwire in after() fails the run if anything tried api.telegram.org.
});

// ---- /api/quiz-lead/time ------------------------------------------------------------------------------

test("a call time is stored beside the lead and texts who to call, when, and where the invite goes", async () => {
  const { id } = await (await post(lead, "/api/quiz-lead", contact)).json();
  await texts(1);
  tg.calls.length = 0;

  const res = await post(time, "/api/quiz-lead/time", { id, slot: "Tomorrow morning" });
  assert.equal(res.status, 200);
  assert.deepEqual(JSON.parse(await readFile(path.join(store, `quiz-times/${id}.json`), "utf8")).slot, "Tomorrow morning");

  const calls = await texts(1);
  assert.equal(calls.length, 1);
  const lines = calls[0].body.text.split("\n");
  assert.equal(lines[0], "Call Test Owner, Acme Air: tomorrow morning");
  assert.equal(lines[1], "+15128675309");
  assert.equal(lines.at(-1), "Set a time for the diagnostic mapping call, then send the invite to owner@example.com.");
});

test("a call time for a lead that doesn't exist, or a time we don't offer, texts nobody", async () => {
  assert.equal((await post(time, "/api/quiz-lead/time", { id: "20261130T182551Z-8c7fcad1298772f3", slot: "Tomorrow morning" })).status, 404);
  assert.equal((await post(time, "/api/quiz-lead/time", { id: "20261130T182551Z-8c7fcad1298772f3", slot: "Tuesday at 3" })).status, 400);
  assert.equal((await texts(0)).length, 0);
});
