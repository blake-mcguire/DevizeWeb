import { Marked, type Tokens } from "marked";

/**
 * Turns a post body (Markdown, written by Blake) into the HTML the post page prints.
 * Shared by the public page and the editor's live preview, so what he sees while
 * writing is what goes up.
 *
 *  - Every H2 and H3 gets an id, and the H2s make the table of contents.
 *  - A quote that starts with "Try this week" becomes the callout box.
 *  - Tables scroll sideways on a phone instead of breaking the page.
 *  - Links to other sites carry rel="noopener".
 */

export type TocEntry = { id: string; text: string };

function plain(text: string): string {
  return text
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

export function headingId(text: string): string {
  return (
    plain(text)
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 64)
      .replace(/-+$/, "") || "section"
  );
}

function escapeAttr(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

export function renderMarkdown(body: string): { html: string; toc: TocEntry[] } {
  const toc: TocEntry[] = [];
  const used = new Map<string, number>();
  const uniqueId = (text: string) => {
    const base = headingId(text);
    const n = used.get(base) ?? 0;
    used.set(base, n + 1);
    return n ? `${base}-${n + 1}` : base;
  };

  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }: Tokens.Heading) {
        const inner = this.parser.parseInline(tokens);
        if (depth === 2 || depth === 3) {
          const id = uniqueId(inner);
          if (depth === 2) toc.push({ id, text: plain(inner) });
          return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
        }
        return `<h${depth}>${inner}</h${depth}>\n`;
      },
      blockquote({ tokens }: Tokens.Blockquote) {
        const inner = this.parser.parse(tokens);
        const isTry = /^<p>\s*(?:<strong>)?\s*Try this week/i.test(inner.trim());
        return isTry
          ? `<aside class="callout-try" aria-label="Try this week">${inner}</aside>\n`
          : `<blockquote>${inner}</blockquote>\n`;
      },
      table(token: Tokens.Table) {
        const head = token.header.map((cell) => `<th scope="col">${this.parser.parseInline(cell.tokens)}</th>`).join("");
        const rows = token.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${this.parser.parseInline(cell.tokens)}</td>`).join("")}</tr>`)
          .join("\n");
        return `<div class="table-wrap" role="region" aria-label="Table" tabindex="0"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
      },
      link({ href, title, tokens }: Tokens.Link) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//i.test(href) && !/^https?:\/\/(www\.)?devize\.ai/i.test(href);
        const titleAttr = title ? ` title="${escapeAttr(title)}"` : "";
        const rel = external ? ' rel="noopener"' : "";
        return `<a href="${escapeAttr(href)}"${titleAttr}${rel}>${text}</a>`;
      },
    },
  });

  const html = marked.parse(body, { async: false }) as string;
  return { html, toc };
}

/** About 230 words a minute, rounded up, never under one. */
export function readingMinutes(body: string): number {
  const words = plain(body).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 230));
}

/** The first paragraph of the body, as plain text (used by the SEO checks). */
export function firstParagraph(body: string): string {
  const para = body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .find((p) => p && !p.startsWith("#") && !p.startsWith(">") && !p.startsWith("|") && !p.startsWith("**Source"));
  return para ? plain(para.replace(/[*_`[\]]/g, "").replace(/\((https?:[^)]+)\)/g, "")) : "";
}
