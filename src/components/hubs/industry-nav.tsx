import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/page-parts";
import { getHub, getHubs, showsFaq } from "@/lib/hubs/content";
import { hubIndustry, hubPath } from "@/lib/hubs/industries";
import { tradesForHub } from "@/lib/industries";
import { cn } from "@/lib/cn";

/**
 * Blake, 15 Dec 2026: "The Industries page should have their blog and FAQ attached and at the
 * top of the page so they can either find it from the blog hub or from the individual industry
 * types page." Two strips that sit right under the site header:
 *
 *   IndustryNav       on a trade page (/industries/<slug>) and on its hub (/ai-automation/<slug>):
 *                     the trade pages that share the hub, its blog (the hub page: ideas and
 *                     articles) and its FAQ, so each side links to the other.
 *   IndustryBlogLinks on the Industries page and the blog: every industry's blog and FAQ.
 *
 * Both print only what is live (everything under `next dev`), so the live site never links to
 * a hub or an FAQ that isn't there yet.
 */

const pill =
  "inline-block rounded-full border px-3.5 py-1.5 text-sm font-bold transition-colors border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]";
const pillCurrent = "border-[var(--color-brand)] bg-[var(--color-brand)] text-white hover:text-white";

function Strip({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <nav aria-label={label} className="no-print border-b border-[var(--color-border)] bg-paper">
      <Container className="flex flex-wrap items-center gap-x-5 gap-y-2 py-3">
        <span className="text-[0.8125rem] font-bold uppercase tracking-[0.08em] text-[var(--color-ink-muted)]">{title}</span>
        <ul className="flex flex-wrap gap-2">{children}</ul>
      </Container>
    </nav>
  );
}

/** `current` is the trade slug on a trade page, or "blog" on the hub itself. */
export function IndustryNav({ hub, current }: { hub: string; current: string }) {
  const live = getHub(hub);
  const info = hubIndustry(hub);
  if (!live || !info) return null;
  const items = [
    ...tradesForHub(hub).map((t) => ({ key: t.slug, href: `/industries/${t.slug}`, label: t.name })),
    { key: "blog", href: hubPath(hub), label: "Blog" },
    ...(showsFaq(live) ? [{ key: "faq", href: `${hubPath(hub)}#faq`, label: "FAQ" }] : []),
  ];
  return (
    <Strip label={`More for ${info.audience}`} title={info.name}>
      {items.map((item) => (
        <li key={item.key}>
          <Link href={item.href} aria-current={item.key === current ? "page" : undefined} className={cn(pill, item.key === current && pillCurrent)}>
            {item.label}
          </Link>
        </li>
      ))}
    </Strip>
  );
}

export function IndustryBlogLinks() {
  const hubs = getHubs();
  if (!hubs.length) return null;
  return (
    <Strip label="Blog and FAQ by industry" title="Blog and FAQ by industry">
      {hubs.map((h) => (
        <li key={h.industry}>
          <Link href={hubPath(h.industry)} className={pill}>
            {hubIndustry(h.industry)?.name ?? h.industry}
          </Link>
        </li>
      ))}
    </Strip>
  );
}
