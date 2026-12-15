/**
 * The blog's rules (src/lib/blog/*): the post file format, drafts started from the
 * radar (✍ prompts only, never an AI summary), the publish checks, and the Markdown
 * rendering (heading ids, the table of contents, the Try-this-week callout).
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { aiSummaryMatches, publishBlockers, seoChecks } from "../src/lib/blog/checks.ts";
import { PROMPT_MARK, parsePostFile, serializePostFile, slugify, unwrittenParts } from "../src/lib/blog/frontmatter.ts";
import { renderMarkdown } from "../src/lib/blog/markdown.ts";
import { buildDraft } from "../src/lib/blog/template.ts";

const TEMPLATE = readFileSync(new URL("../content/blog/_template.md", import.meta.url), "utf8");
const ITEMS = [
  { title: "ChatGPT adds *shared* projects [beta]", source: "OpenAI News", url: "https://openai.com/index/shared-projects" },
  { title: "Gemini comes to Sheets", source: "Google Workspace Blog", url: "https://blog.google/products/workspace/gemini-sheets" },
  { title: "Copilot in Outlook", source: "Microsoft 365 Blog", url: "https://www.microsoft.com/en-us/microsoft-365/blog/x" },
];
const SECRET_SUMMARY = "OpenAI released shared projects to every Plus and Team subscriber this week at no extra cost.";

test("a draft from the radar: frontmatter filled, every body section still a ✍ prompt", () => {
  const text = buildDraft(TEMPLATE, { date: "2026-12-14", items: ITEMS, digest: "2026-12-14" });
  const { meta, body } = parsePostFile(text);
  assert.equal(meta.draft, true);
  assert.equal(meta.date, "2026-12-14");
  assert.equal(meta.radarDigest, "2026-12-14");
  assert.deepEqual(meta.sources.map((s) => s.url), ITEMS.map((i) => i.url));

  // One story section per pick, headed by its feed title behind a ✍, with a Source line.
  const h2 = body.split("\n").filter((l) => l.startsWith("## "));
  assert.equal(h2.filter((l) => l.startsWith(`## ${PROMPT_MARK}`)).length, 3, "one ✍ heading per picked story");
  assert.ok(h2.includes("## Process teardown: ✍ name of the process"));
  assert.ok(body.includes("## ✍ ChatGPT adds \\*shared\\* projects \\[beta\\]"), "feed titles are escaped");
  assert.ok(body.includes("**Source:** [OpenAI News](https://openai.com/index/shared-projects)"));
  assert.equal((body.match(/### What happened/g) ?? []).length, 3);
  assert.ok(body.includes("## Process teardown"));
  assert.ok(body.includes("## My bottom line this week"));

  // Every paragraph under a heading is a prompt; nothing else was written in.
  for (const para of body.split(/\n{2,}/)) {
    const p = para.trim();
    if (!p || p.startsWith("#") || p.startsWith("**Source:**") || p.startsWith("|")) continue;
    assert.ok(p.includes(PROMPT_MARK), `not a prompt: ${p.slice(0, 60)}`);
  }
  assert.ok(!text.includes(SECRET_SUMMARY));
});

test("a draft can't be published while any ✍ is left", () => {
  const { meta, body } = parsePostFile(buildDraft(TEMPLATE, { date: "2026-12-14", items: ITEMS.slice(0, 2) }));
  const blockers = publishBlockers("ai-tools-for-small-business", meta, body);
  assert.ok(blockers.some((b) => b.startsWith("Still to write")));
  assert.ok(unwrittenParts(meta, body).includes("Title"));
  assert.ok(publishBlockers("draft-2026-12-14", meta, body).some((b) => b.includes("draft-")));
});

test("a written post passes, and the AI summary check catches a pasted summary", () => {
  const meta = parsePostFile(TEMPLATE).meta;
  Object.assign(meta, {
    title: "AI tools for small business: 3 moves this week",
    description: "Three new AI tools for small business owners to use this week, plus a rebuilt invoicing process that saves about five hours.",
    keyword: "ai tools for small business",
    dek: "What shipped and how to use it.",
    tldr: ["One", "Two"],
    playbook: { title: "Invoice SOP", url: "https://www.devize.ai/x.pdf", label: "Get it" },
  });
  const body = "AI tools for small business got better this week.\n\n## AI tools for small business: shared projects\n\nMy words.\n\n## Two\n\nText.\n\n## Three\n\nText.";
  assert.deepEqual(publishBlockers("ai-tools-for-small-business", meta, body), []);
  assert.ok(seoChecks("ai-tools-for-small-business", meta, body).filter((c) => c.label.startsWith("Keyword")).every((c) => c.ok));
  const pasted = `${body}\n\n${SECRET_SUMMARY}`;
  assert.deepEqual(aiSummaryMatches(pasted, [{ title: "Shared projects", summary: SECRET_SUMMARY }]), ["Shared projects"]);
  assert.deepEqual(aiSummaryMatches(body, [{ title: "Shared projects", summary: SECRET_SUMMARY }]), []);
});

test("the file format round-trips, and a typo never publishes", () => {
  const { meta, body } = parsePostFile(TEMPLATE);
  const again = parsePostFile(serializePostFile(meta, body));
  assert.deepEqual(again.meta, meta);
  assert.equal(again.body, body);
  assert.equal(parsePostFile('---\ntitle: "x"\ndraft: flase\n---\nBody').meta.draft, true);
  assert.equal(parsePostFile('---\ntitle: "x"\ndraft: false\n---\nBody').meta.draft, false);
  assert.equal(slugify("ChatGPT & Gemini: What's New?"), "chatgpt-and-gemini-what-s-new");
});

test("markdown: H2 ids and contents, the callout, scrolling tables, safe links", () => {
  const { html, toc } = renderMarkdown(
    "Intro.\n\n## Process teardown: invoicing\n\n### How it runs today\n\nText.\n\n> **Try this week:** Do X.\n\n| Step | Before |\n| --- | --- |\n| 1 | 2 |\n\n## Process teardown: invoicing\n\n[OpenAI](https://openai.com) and [us](/about)."
  );
  assert.deepEqual(toc, [
    { id: "process-teardown-invoicing", text: "Process teardown: invoicing" },
    { id: "process-teardown-invoicing-2", text: "Process teardown: invoicing" },
  ]);
  assert.ok(html.includes('<h3 id="how-it-runs-today">'));
  assert.ok(html.includes('<aside class="callout-try"'));
  assert.ok(html.includes('<div class="table-wrap"'));
  assert.ok(html.includes('<a href="https://openai.com" rel="noopener">'));
  assert.ok(html.includes('<a href="/about">'));
});
