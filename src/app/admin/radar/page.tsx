import type { Metadata } from "next";
import { DigestSelect, RadarItems } from "@/components/admin/radar-controls";
import type { DigestJson } from "@/lib/radar/digest";
import type { Candidate } from "@/lib/radar/pipeline";
import { DIGEST_DIR } from "@/lib/radar/run";
import { getRepoStore } from "@/lib/repo-store";

export const metadata: Metadata = { title: "AI Radar" };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ d?: string }> };

function when(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "America/Chicago" });
}

const STATUS_LABEL: Record<string, string> = {
  included: "In digest",
  "over-limit": "Over the limit",
  "below-threshold": "Scored under 6",
  "same-story": "Same story",
  "not-scored": "Not scored",
  excluded: "Excluded",
  "seen-before": "Earlier digest",
  duplicate: "Duplicate",
};

function toItem(c: Candidate) {
  return {
    id: c.id,
    title: c.title,
    summary: c.summary,
    source: c.source,
    link: c.link,
    actionable: c.actionable,
    weight: c.weight,
    alsoCoveredBy: c.alsoCoveredBy,
    angles: c.angles ?? [],
  };
}

export default async function RadarPage({ searchParams }: Props) {
  const store = getRepoStore();
  const { d } = await searchParams;
  const dates = (await store.list(DIGEST_DIR))
    .filter((e) => /^\d{4}-\d{2}-\d{2}\.json$/.test(e.name))
    .map((e) => e.name.slice(0, 10))
    .sort()
    .reverse();
  const date = d && dates.includes(d) ? d : dates[0];
  const file = date ? await store.read(`${DIGEST_DIR}/${date}.json`) : null;
  const digest = file ? (JSON.parse(file.content) as DigestJson) : null;

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-brand)]">AI News Radar</p>
          <h1 className="mt-1 text-[2rem] font-extrabold leading-tight tracking-[-0.03em] text-[var(--color-ink)]">
            {digest ? `AI Radar: ${digest.window.label}` : "No digest yet"}
          </h1>
          {digest && (
            <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
              Ran {new Date(digest.generatedAt).toLocaleString("en-US", { timeZone: "America/Chicago", dateStyle: "medium", timeStyle: "short" })} Central ·{" "}
              {digest.trigger === "scheduled" ? "Weekly task" : "Run by hand"} ·{" "}
              {[...digest.items, ...digest.candidates].some((c) => c.scoredBy === "claude") ? `scored by ${digest.model}` : "ranked from feed text only"}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {dates.length > 0 && <DigestSelect dates={dates} current={date ?? ""} />}
        </div>
      </div>

      <p className="max-w-3xl text-sm text-[var(--color-ink-soft)]">
        The radar runs every Monday morning as a scheduled task in the Claude app on this Mac, and the digest shows up here.
        To run it now: in the Claude app, open Scheduled, pick AI News Radar, and press Run now. Reload this page when it finishes.
      </p>

      {!digest && <p className="text-[var(--color-ink-soft)]">No digest yet. The first one appears after the task runs.</p>}

      {digest && (
        <>
          {(digest.scoringError || digest.configProblems.length > 0) && (
            <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950">
              {digest.scoringError && <p>{digest.scoringError}</p>}
              {digest.configProblems.map((p) => (
                <p key={p}>sources.yaml: {p}</p>
              ))}
            </div>
          )}

          <section aria-labelledby="digest-heading">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 id="digest-heading" className="text-xl font-extrabold tracking-[-0.02em] text-[var(--color-ink)]">
                This week&apos;s list ({digest.items.length + (digest.frontier?.length ?? 0)})
              </h2>
              <p className="text-sm text-[var(--color-ink-muted)]">Tick 2 or 3 stories, then start a post. Summaries are AI-written research: they never go into the post.</p>
            </div>
            <RadarItems
              digest={digest.date}
              sections={[
                {
                  key: "ready",
                  title: "Ready to use",
                  blurb: "Products and features a business can switch on now.",
                  scoreLabel: "Actionable",
                  items: digest.items.map(toItem),
                },
                {
                  key: "frontier",
                  title: "On the frontier",
                  blurb: "Research, techniques, new models and startup launches: the raw material to translate into business insight.",
                  scoreLabel: "Insight",
                  items: (digest.frontier ?? []).map(toItem),
                },
              ]}
            />
          </section>

          <section aria-labelledby="feeds-heading">
            <h2 id="feeds-heading" className="text-xl font-extrabold tracking-[-0.02em] text-[var(--color-ink)]">
              Feed health
            </h2>
            <div className="mt-3 overflow-x-auto rounded-lg border border-[var(--color-border)]">
              <table className="w-full text-left text-sm">
                <thead className="bg-[var(--color-surface-raised)] text-[var(--color-ink)]">
                  <tr>
                    <th className="px-3 py-2">Feed</th>
                    <th className="px-3 py-2">Status</th>
                    <th className="px-3 py-2 text-right">Items</th>
                    <th className="px-3 py-2 text-right">This week</th>
                    <th className="px-3 py-2">Newest item</th>
                    <th className="px-3 py-2">Problem</th>
                  </tr>
                </thead>
                <tbody>
                  {digest.feeds.map((f) => (
                    <tr key={f.url} className="border-t border-[var(--color-border)] align-top">
                      <td className="px-3 py-2">
                        <a href={f.url} target="_blank" rel="noopener" className="font-semibold text-[var(--color-ink)] hover:text-[var(--color-brand)]">
                          {f.name}
                        </a>
                        <span className="ml-2 text-xs text-[var(--color-ink-muted)]">{f.type}</span>
                      </td>
                      <td className="px-3 py-2">
                        {!f.ok ? (
                          <span className="rounded bg-red-100 px-2 py-0.5 font-semibold text-red-800">Failed</span>
                        ) : f.stale ? (
                          <span className="rounded bg-amber-100 px-2 py-0.5 font-semibold text-amber-900">Stale (30+ days)</span>
                        ) : (
                          <span className="rounded bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-800">OK</span>
                        )}
                      </td>
                      <td className="px-3 py-2 text-right tabular-nums">{f.itemsFound}</td>
                      <td className="px-3 py-2 text-right tabular-nums">
                        {f.itemsInWindow}
                        {(f.fromSnapshot ?? 0) > 0 && <span className="block text-xs text-[var(--color-ink-muted)]">{f.fromSnapshot} from snapshots</span>}
                      </td>
                      <td className="px-3 py-2">{when(f.newest)}</td>
                      <td className="px-3 py-2 text-[var(--color-ink-soft)]">{f.error ?? ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <details className="rounded-lg border border-[var(--color-border)]">
            <summary className="cursor-pointer px-4 py-3 font-bold text-[var(--color-ink)]">
              Everything this run looked at ({digest.candidates.length} stories from the last week) and why each was kept or dropped
            </summary>
            <div className="overflow-x-auto border-t border-[var(--color-border)]">
              <table className="w-full text-left text-sm">
                <thead className="bg-[var(--color-surface-raised)]">
                  <tr>
                    <th className="px-3 py-2">Story</th>
                    <th className="px-3 py-2">Source</th>
                    <th className="px-3 py-2">Result</th>
                    <th className="px-3 py-2 text-right">Score</th>
                    <th className="px-3 py-2">Why</th>
                  </tr>
                </thead>
                <tbody>
                  {digest.candidates.map((c, i) => (
                    <tr key={i} className="border-t border-[var(--color-border)] align-top">
                      <td className="max-w-md px-3 py-2">
                        <a href={c.link} target="_blank" rel="noopener" className="font-medium text-[var(--color-ink)] hover:text-[var(--color-brand)]">
                          {c.title}
                        </a>
                        {c.summary && c.status !== "included" && <p className="mt-1 text-xs text-[var(--color-ink-muted)]">{c.summary}</p>}
                      </td>
                      <td className="whitespace-nowrap px-3 py-2">{c.source}</td>
                      <td className="whitespace-nowrap px-3 py-2">{STATUS_LABEL[c.status] ?? c.status}{c.status === "included" ? (c.lane === "frontier" ? " (frontier)" : " (ready)") : ""}</td>
                      <td className="px-3 py-2 text-right tabular-nums">{c.actionable === null ? "—" : `${c.actionable} × ${c.weight}`}</td>
                      <td className="px-3 py-2 text-[var(--color-ink-soft)]">
                        {c.note}
                        {c.matches.tools.length > 0 && <span className="block text-xs">Tools: {c.matches.tools.join(", ")}</span>}
                        {c.matches.functions.length > 0 && <span className="block text-xs">Functions: {c.matches.functions.join(", ")}</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </>
      )}
    </div>
  );
}
