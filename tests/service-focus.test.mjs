// 17 Dec 2026 (Blake: "remove ecommerce companies, I would like to keep a service based focus", then "remove Saas,
// They tend to be relatively advanced"). Every list of the industries we serve leaves both out: the industry pages and their groups, the hubs, the quiz, the trade icons,
// the industry page components and the radar's target industries.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { HUB_INDUSTRIES } from "../src/lib/hubs/industries.ts";
import { INDUSTRIES, INDUSTRY_GROUPS } from "../src/lib/industries.ts";
import { QUIZ_QUESTIONS, TRADE_BY_HUB } from "../src/lib/quiz.ts";
import { DEFAULT_INDUSTRIES } from "../src/lib/radar/config.ts";

const ECOM = /e-?commerce|online store|shopify|\bsaas\b/i;

test("no list of the industries we serve includes ecommerce or SaaS", () => {
  assert.doesNotMatch(JSON.stringify(INDUSTRIES), ECOM, "industry pages");
  assert.doesNotMatch(JSON.stringify(INDUSTRY_GROUPS), ECOM, "industry groups");
  assert.doesNotMatch(JSON.stringify(HUB_INDUSTRIES), ECOM, "hubs");
  const trade = QUIZ_QUESTIONS.find((q) => q.id === "trade");
  assert.doesNotMatch(JSON.stringify(trade.options), ECOM, "quiz");
  assert.doesNotMatch(JSON.stringify(TRADE_BY_HUB), ECOM, "quiz links from hubs");
  assert.doesNotMatch(JSON.stringify(DEFAULT_INDUSTRIES), ECOM, "radar defaults");
  // Info Products stay (Blake: "sometimes they have fulfillment on the backend").
  assert.ok(HUB_INDUSTRIES.some((i) => i.slug === "info-product-businesses"));
  assert.ok(trade.options.some((o) => o.label === "Info product business"));
  const mission = readFileSync("radar/mission.yaml", "utf8");
  const industries = mission.slice(mission.indexOf("\nindustries:"), mission.indexOf("\nfrontier:"));
  assert.doesNotMatch(industries, ECOM, "radar mission");
});

test("the 12 industry pages, each with its own component and icon, and nothing left of the ecommerce page", () => {
  assert.equal(INDUSTRIES.length, 12);
  assert.ok(!existsSync("src/components/industries/ecommerce.tsx"));
  const route = readFileSync("src/app/(site)/industries/[slug]/page.tsx", "utf8");
  const icons = readFileSync("src/components/trade-icon.tsx", "utf8");
  for (const i of INDUSTRIES) {
    assert.ok(route.includes(`"${i.slug}"`) || route.includes(`${i.slug}:`), `${i.slug} has a page`);
    assert.ok(icons.includes(`"${i.slug}"`) || icons.includes(`${i.slug}:`), `${i.slug} has an icon`);
  }
  assert.doesNotMatch(route + icons, ECOM);
  assert.deepEqual(INDUSTRY_GROUPS.map((g) => g.label), ["Professional services", "Healthcare", "Logistics", "Construction and home services"]);
  for (const g of INDUSTRY_GROUPS) assert.ok(INDUSTRIES.some((i) => i.group === g.id), `${g.label} isn't empty`);
});

// 17 Dec 2026 (Blake, "Yes, put it back"): the site says who it's for in service words again, as on the live site.
test("the site's line, the quiz and the industries page say service business", async () => {
  const { TAGLINE, SITE_DESCRIPTION } = await import("../src/lib/offer-copy.ts");
  assert.equal(TAGLINE, "AI implementation advisory for service businesses.");
  assert.match(SITE_DESCRIPTION, /for service businesses\. /);
  const trade = QUIZ_QUESTIONS.find((q) => q.id === "trade");
  assert.equal(trade.question, "What kind of service business do you run?");
  assert.equal(trade.options.at(-1).label, "Another service business");
  assert.ok(readFileSync("src/app/opengraph-image.tsx", "utf8").includes(TAGLINE), "the share image prints the line");
  assert.match(readFileSync("src/app/(site)/bottleneck/page.tsx", "utf8"), /A quick diagnostic for service businesses:/);
  assert.match(readFileSync("src/app/(site)/industries/page.tsx", "utf8"), /Run a different service business that serves the public\?/);
});

// 17 Dec 2026 (Blake, "Yes, change both"): the home page's intro and the newsletter line too.
test("no line a visitor reads says small and mid-sized businesses", async () => {
  const { HOME_WHAT_WE_DO } = await import("../src/lib/offer-copy.ts");
  const { SERIES } = await import("../src/lib/site.ts");
  assert.match(HOME_WHAT_WE_DO.intro, /^Devize is an AI implementation advisory firm for service businesses\./);
  assert.equal(SERIES.tagline, "Practical AI moves for service businesses, every week.");
  assert.doesNotMatch(JSON.stringify([HOME_WHAT_WE_DO, SERIES]), /small and mid-sized/i);
});
