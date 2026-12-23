// 17 Dec 2026 (Blake: "Can we do a more beigish / opaley white for the background, The softer white makes it
// easier to keep reading the words"). The public site's white is a warm paper colour. Its sections, cards, header
// and menus fill with bg-paper, so a new card written with bg-white would show up as a bright box on the page.
// The admin pages and the prospect pages under /a/ and /u/ keep plain white.
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const css = readFileSync("src/app/globals.css", "utf8");

test("the public site's page is the warm paper colour, and plain white everywhere else", () => {
  const site = css.match(/body:has\(\.site-chrome\)\s*\{([^}]*)\}/)[1];
  const paper = site.match(/--color-paper:\s*(#[0-9a-f]{6})/i)[1].toLowerCase();
  assert.notEqual(paper, "#ffffff");
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(paper.slice(i, i + 2), 16));
  assert.ok(r >= g && g >= b && r - b >= 6, `${paper} should be a warm off-white`);
  assert.ok(b >= 0xe0, `${paper} should stay light`);
  assert.match(site, /background:\s*var\(--color-paper\)/);
  assert.match(css.match(/:root\s*\{([^}]*)\}/)[1], /--color-paper:\s*#FFFFFF/i, "white outside the site");
  assert.match(css.match(/@theme inline\s*\{([^}]*)\}/)[1], /--color-paper:\s*var\(--color-paper\)/);
  const chrome = css.match(/\n\.site-chrome\s*\{([^}]*)\}/)[1];
  assert.match(chrome, /--color-surface:\s*var\(--color-paper\)/);
  assert.match(chrome, /--color-surface-soft:\s*var\(--color-paper\)/);
  assert.match(css, /\.site-chrome \.on-navy \.bg-paper/, "a paper card on navy flips its colours back");
});

test("no solid bg-white is left on the public site", () => {
  const skip = ["src/app/admin", "src/components/admin", "src/app/a", "src/app/u"];
  // The small signal bars on the dark job cards are a mark on purple, not a surface.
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
