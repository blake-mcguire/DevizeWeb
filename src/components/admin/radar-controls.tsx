"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";

/** The interactive parts of /admin/radar: picking a week and starting a post. */

export function DigestSelect({
  dates,
  current,
}: {
  dates: string[];
  current: string;
}) {
  const router = useRouter();
  return (
    <label className="flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)]">
      Digest
      <select
        value={current}
        onChange={(e) => router.push(`/admin/radar?d=${e.target.value}`)}
        className="h-10 rounded-full border border-[var(--color-border)] bg-white px-4 text-sm"
      >
        {dates.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>
    </label>
  );
}

type Item = {
  id: string;
  title: string;
  summary: string;
  source: string;
  link: string;
  actionable: number | null;
  weight: number;
  alsoCoveredBy: string[];
  angles: { industry: string; idea: string }[];
};
type Section = {
  key: string;
  title: string;
  blurb: string;
  scoreLabel: string;
  items: Item[];
};

/** Both sections of the digest, with one set of checkboxes across them for starting a post. */
export function RadarItems({
  digest,
  sections,
}: {
  digest: string;
  sections: Section[];
}) {
  const router = useRouter();
  const [picked, setPicked] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function toggle(id: string) {
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  }

  async function start() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ digest, ids: picked }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok)
        throw new Error(data.error || `Error ${res.status}`);
      router.push(`/admin/blog/${data.slug}`);
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }

  return (
    <div className="mt-4 space-y-8">
      {sections.map((section) => (
        <div key={section.key}>
          <h3 className="text-lg font-extrabold tracking-[-0.01em] text-[var(--color-ink)]">
            {section.title} ({section.items.length})
          </h3>
          <p className="mt-0.5 text-sm text-[var(--color-ink-muted)]">
            {section.blurb}
          </p>
          {section.items.length === 0 ? (
            <p className="mt-3 text-[var(--color-ink-soft)]">
              Nothing scored 6 or higher this week. The full list below shows
              what came in.
            </p>
          ) : (
            <ol className="mt-3 space-y-3">
              {section.items.map((item, i) => {
                const on = picked.includes(item.id);
                return (
                  <li key={item.id}>
                    <label
                      className={`flex cursor-pointer gap-4 rounded-lg border p-4 transition-colors ${on ? "border-[var(--color-brand)] bg-[var(--color-surface-raised)]" : "border-[var(--color-border)] bg-white hover:border-[var(--color-brand)]/50"}`}
                    >
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() => toggle(item.id)}
                        className="mt-1.5 h-4 w-4 shrink-0 accent-[var(--color-brand)]"
                      />
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-baseline gap-x-3">
                          <span className="text-sm font-bold tabular-nums text-[var(--color-ink-muted)]">
                            {i + 1}.
                          </span>
                          <span className="text-[1.0625rem] font-bold leading-snug text-[var(--color-ink)]">
                            {item.title}
                          </span>
                        </span>
                        <span className="mt-1.5 block text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">
                          <strong className="text-[var(--color-ink)]">
                            Summary:
                          </strong>{" "}
                          {item.summary}
                        </span>
                        {item.angles.length > 0 && (
                          <span className="mt-2 block rounded-md bg-[var(--color-surface-raised)] px-3 py-2 text-sm leading-relaxed text-[var(--color-ink-soft)]">
                            <strong className="block text-[var(--color-ink)]">Industry angles (Claude&apos;s ideas, not for the post):</strong>
                            {item.angles.map((a) => (
                              <span key={a.industry} className="mt-1 block">
                                <strong className="text-[var(--color-ink)]">{a.industry}:</strong> {a.idea}
                              </span>
                            ))}
                          </span>
                        )}
                        <span className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                          <span>
                            <strong>Source:</strong> {item.source}
                            {item.alsoCoveredBy.length > 0 && (
                              <span className="text-[var(--color-ink-muted)]">
                                {" "}
                                (also: {item.alsoCoveredBy.join(", ")})
                              </span>
                            )}
                          </span>
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener"
                            className="font-semibold text-[var(--color-brand)] hover:underline"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Link ↗
                          </a>
                          <span className="text-[var(--color-ink-muted)]">
                            {section.scoreLabel} {item.actionable}/10 × weight{" "}
                            {item.weight}
                          </span>
                        </span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      ))}
      <div className="sticky bottom-0 mt-4 flex flex-wrap items-center gap-4 border-t border-[var(--color-border)] bg-white/95 py-4 backdrop-blur">
        <Button onClick={start} disabled={busy || picked.length === 0}>
          {busy
            ? "Starting the draft…"
            : `Start post from selected (${picked.length})`}
        </Button>
        <p className="text-sm text-[var(--color-ink-muted)]">
          {picked.length > 3
            ? "That's more than 3: the brief works best with 2 or 3 stories."
            : "Makes a draft with a story section and Source line per pick. Every paragraph is yours to write."}
        </p>
        {error && <p className="text-sm font-semibold text-red-700">{error}</p>}
      </div>
    </div>
  );
}
