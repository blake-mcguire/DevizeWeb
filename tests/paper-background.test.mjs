// 17 Dec 2026 (Blake: "Can we do a more beigish / opaley white for the background, The softer white makes it
// easier to keep reading the words"). 28 Dec 2026: the public site's colors are Deep Pine (src/app/colors.css). The page is
// a soft off-white, never plain white. Cards, the header and menus are white and fill with bg-paper,
// which also flips back inside a dark section. The admin pages share these colors; the prospect pages under /a/ and /u/ do not.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const css = readFileSync("src/app/globals.css", "utf8");

/** The site's own colors, by name. */
const colors = Object.fromEntries(
  [...readFileSync("src/app/colors.css", "utf8").match(/body:has\(\.site-chrome\)\s*\{([^}]*)\}/)[1].matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim().toLowerCase()])
);
const light = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => (Math.max(light(a), light(b)) + 0.05) / (Math.min(light(a), light(b)) + 0.05);

test("the page is a soft off-white and every word on it is easy to read", () => {
  assert.notEqual(colors["--c-page"], "#ffffff", "the page is never plain white");
  assert.ok(light(colors["--c-page"]) > 0.8, "the page should stay light");
  for (const [text, on] of [
    ["ink", "page"], ["soft", "page"], ["soft", "wash"], ["mark", "page"], ["go-ink", "page"], ["stuck-ink", "page"], ["bad", "page"],
    ["on-field", "field"], ["on-field-soft", "field"], ["on-field-soft", "node"], ["pen", "field"], ["pen", "node"],
    ["on-cta", "cta"], ["on-cta", "cta-hover"], ["on-go", "go"], ["on-stuck", "stuck"], ["stuck-num", "stuck-field"], ["on-tile", "tile"],
  ]) {
    const ratio = contrast(colors[`--c-${text}`], colors[`--c-${on}`]);
    assert.ok(ratio >= 4.5, `${text} on ${on} is ${ratio.toFixed(2)}, and small words need 4.5`);
  }
});

test("the colors repeated outside the stylesheet match it, and the hero image is there", () => {
  const lib = readFileSync("src/lib/colors.ts", "utf8");
  const pick = (block, name) => lib.match(new RegExp(`${block} = \\{[^}]*\\b${name}: "(#[0-9A-F]{6})"`, "i"))[1].toLowerCase();
  assert.equal(pick("LOGO", "mark"), colors["--c-logo"]);
  assert.equal(pick("LOGO", "word"), colors["--c-logo-word"]);
  assert.equal(pick("LOGO", "onDark"), colors["--c-logo-on-dark"]);
  assert.equal(pick("CARD", "bg"), colors["--c-field"]);
  assert.equal(pick("CARD", "ink"), colors["--c-on-field"]);
  assert.equal(pick("CARD", "soft"), colors["--c-on-field-soft"]);
  assert.equal(pick("CARD", "accent"), colors["--c-pen"]);
  const icon = readFileSync("src/app/icon.svg", "utf8").toLowerCase();
  assert.ok(icon.includes(colors["--c-field"]) && icon.includes(colors["--c-logo-on-dark"]), "the tab icon");
  for (const w of [800, 1100, 1500]) assert.ok(existsSync(`public/hero/devize-deep-pine-${w}.webp`), `hero image, ${w} wide`);
});

test("cards fill with bg-paper on the public site, and the pages outside it stay plain white", () => {
  const site = css.match(/body:has\(\.site-chrome\)\s*\{([^}]*)\}/)[1];
  assert.match(site, /--color-paper:\s*var\(--c-card\)/);
  assert.match(site, /background:\s*var\(--c-page\)/);
  assert.match(css.match(/:root\s*\{([^}]*)\}/)[1], /--color-paper:\s*#FFFFFF/i, "white outside the site");
  assert.match(css.match(/@theme inline\s*\{([^}]*)\}/)[1], /--color-paper:\s*var\(--color-paper\)/);
  const chrome = css.match(/\n\.site-chrome\s*\{([^}]*)\}/)[1];
  assert.match(chrome, /--color-surface:\s*var\(--color-paper\)/);
  assert.match(chrome, /--color-surface-soft:\s*var\(--color-paper\)/);
  assert.match(css, /\.site-chrome \.on-navy \.bg-paper/, "a paper card on a dark section flips its colors back");
});

test("no solid bg-white is left on the public site", () => {
  const skip = ["src/app/admin", "src/components/admin", "src/app/a", "src/app/u"];
  // The small signal bars on the dark job cards are a mark on a dark card, not a surface.
  const allowed = [['src/components/industries/job-flow.tsx', '(onDark ? "bg-white" :']];
  const hits = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (skip.includes(path)) continue;
      if (statSync(path).isDirectory()) walk(path);
      else if (/\.tsx?$/.test(name)) {
        readFileSync(path, "utf8").split("\n").forEach((line, i) => {
          if (!/(?<![\w-])bg-white(?![\w/-])/.test(line)) return;
          if (allowed.some(([file, text]) => file === path && line.includes(text))) return;
          hits.push(`${path}:${i + 1}`);
        });
      }
    }
  };
  walk("src");
  assert.deepEqual(hits, [], "use bg-paper on the public site");
});
