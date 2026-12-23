"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { ArrowLink } from "@/components/page-parts";
import { cn } from "@/lib/cn";

export type BrowsePost = {
  slug: string;
  href: string;
  title: string;
  summary: string;
  date: string;
  dateLabel: string;
  minutes: number;
  industries: string[];
};

export type BrowseIndustry = { slug: string; name: string; guide: string | null };

const ALL = "all";

// The ?industry= in the address, so a filtered list can be linked to and survives a reload.
// Read with useSyncExternalStore: the server and the first client render see no filter, then the
// client catches up, with no mismatch and no state set in an effect.
function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}
const fromAddress = () => new URLSearchParams(window.location.search).get("industry");
const onServer = () => null;

/**
 * Every post, filtered by industry and sorted by date (Blake, 15 Dec 2026: "the ability to sort
 * stories by industry etc."). The industries offered are the ones the posts are tagged with. When
 * one is picked and it has a live guide (its hub), a link to the guide shows above the list.
 * Every post is in the page's HTML before any filter runs, so all of them can be found.
 */
export function ResourceBrowser({ posts, industries }: { posts: BrowsePost[]; industries: BrowseIndustry[] }) {
  const [choice, setChoice] = useState<string | null>(null);
  const [oldestFirst, setOldestFirst] = useState(false);
  const linked = useSyncExternalStore(subscribe, fromAddress, onServer);
  const known = (slug: string | null) => slug !== null && industries.some((i) => i.slug === slug);
  const selected = choice ?? (known(linked) ? linked! : ALL);

  function pick(slug: string) {
    setChoice(slug);
    const url = new URL(window.location.href);
    if (slug === ALL) url.searchParams.delete("industry");
    else url.searchParams.set("industry", slug);
    window.history.replaceState(null, "", url);
  }

  const shown = posts
    .filter((p) => selected === ALL || p.industries.includes(selected))
    .sort((a, b) => (oldestFirst ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));
  const industry = industries.find((i) => i.slug === selected);
  const nameOf = (slug: string) => industries.find((i) => i.slug === slug)?.name;

  const pill =
    "inline-flex min-h-10 items-center rounded-full border px-4 text-[0.9375rem] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand)]";
  const on = "border-[var(--color-brand)] bg-[var(--color-brand)] text-white";
  const off = "border-[var(--color-border)] bg-paper text-[var(--color-ink)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]";

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        {industries.length > 0 && (
          <div role="group" aria-label="Filter by industry" className="flex flex-wrap gap-2.5">
            <button type="button" aria-pressed={selected === ALL} onClick={() => pick(ALL)} className={cn(pill, selected === ALL ? on : off)}>
              All industries
            </button>
            {industries.map((i) => (
              <button key={i.slug} type="button" aria-pressed={selected === i.slug} onClick={() => pick(i.slug)} className={cn(pill, selected === i.slug ? on : off)}>
                {i.name}
              </button>
            ))}
          </div>
        )}
        <label className="flex shrink-0 items-center gap-3 text-[0.9375rem] font-bold text-[var(--color-ink)]">
          Sort
          <select
            value={oldestFirst ? "oldest" : "newest"}
            onChange={(e) => setOldestFirst(e.target.value === "oldest")}
            className="min-h-10 rounded-md border border-[var(--color-border)] bg-paper px-3 font-semibold text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand)]"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </label>
      </div>

      {industry?.guide && (
        <div className="mt-8 flex flex-col gap-3 rounded-lg border-l-[3px] border-[var(--color-brand)] bg-[var(--color-surface-raised)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-bold text-[var(--color-ink)]">The full {industry.name} guide: automation ideas and answers to common questions.</p>
          <ArrowLink href={industry.guide} className="shrink-0">
            Open the guide
          </ArrowLink>
        </div>
      )}

      <p aria-live="polite" className="mt-8 text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-ink-muted)]">
        {shown.length} post{shown.length === 1 ? "" : "s"}
        {industry ? ` for ${industry.name}` : ""}
      </p>
      <ul className="mt-3 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
        {shown.map((p) => (
          <li key={p.slug} className="py-7">
            <article>
              <p className="text-sm text-[var(--color-ink-muted)]">
                <time dateTime={p.date}>{p.dateLabel}</time> · {p.minutes} min read
                {p.industries.length > 0 && (
                  <>
                    {" · "}
                    {p.industries
                      .map(nameOf)
                      .filter(Boolean)
                      .join(", ")}
                  </>
                )}
              </p>
              <h3 className="mt-1.5 text-[1.375rem] font-extrabold leading-snug tracking-[-0.025em] text-[var(--color-ink)] md:text-[1.625rem]">
                <Link href={p.href} className="hover:text-[var(--color-brand)]">
                  {p.title}
                </Link>
              </h3>
              {p.summary && <p className="mt-2 max-w-3xl leading-relaxed text-[var(--color-ink-soft)]">{p.summary}</p>}
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
