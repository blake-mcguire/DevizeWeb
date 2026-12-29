"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { EDGE, Tile, Wire } from "@/components/nodes";
import { cn } from "@/lib/cn";

export type Story = { id: string; label: string; hook: string; story: readonly string[]; help: string };

/**
 * The five stories as tabs (Blake, 15 Dec 2026: the stories "take up so much screen space so
 * early"). One story shows at a time, beside how we help; the visitor picks the one that sounds
 * like them. Every story stays in the page, so all of it is there for search engines and for
 * anyone who switches.
 *
 * On wide screens the panels share one grid cell, so the box is as tall as the longest story and
 * the page doesn't jump when the tab changes. On phones only the chosen story is shown.
 * Keyboard: the arrow keys, Home and End move between tabs (the ARIA tabs pattern).
 */
export function StoryTabs({ items, helpLabel }: { items: readonly Story[]; helpLabel: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = items.length - 1;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <>
      <div role="tablist" aria-label="Pick the one that sounds like you" className="mt-8 flex flex-wrap gap-2.5">
        {items.map((item, i) => {
          const selected = i === active;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`story-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`story-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "inline-flex min-h-11 items-center rounded-full border px-4 text-[0.9375rem] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand)]",
                selected
                  ? "border-dz-stuck bg-dz-stuck text-dz-on-stuck"
                  : "border-[var(--color-border)] bg-paper text-[var(--color-ink)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 lg:grid">
        {items.map((item, i) => {
          const selected = i === active;
          return (
            <div
              key={item.id}
              role="tabpanel"
              id={`story-${item.id}`}
              aria-labelledby={`story-tab-${item.id}`}
              className={cn(
                "grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:[grid-area:1/1]",
                !selected && "hidden lg:invisible lg:grid",
              )}
            >
              <div className={cn("relative min-w-0 rounded-[14px] bg-paper p-6 shadow-[0_10px_26px_rgb(var(--c-shade)/0.09)] md:p-9", EDGE.stuck)}>
                <Tile icon="warn" tone="stuck" />
                <h3 className="mt-5 font-[family-name:var(--font-display)] text-[1.625rem] leading-[1.12] text-[var(--color-ink)] md:text-[2rem]">{item.hook}</h3>
                <div className="mt-4 space-y-3 text-lg leading-relaxed text-[var(--color-ink-soft)]">
                  {item.story.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
                <Wire at="lg" />
              </div>
              <div className={cn("flex min-w-0 flex-col justify-center rounded-[14px] bg-paper p-6 shadow-[0_10px_26px_rgb(var(--c-shade)/0.09)] md:p-9", EDGE.go)}>
                <Tile icon="check" tone="go" />
                <p className="mt-5 text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-success)]">{helpLabel}</p>
                <p className="mt-3 text-lg font-semibold leading-relaxed text-[var(--color-ink)]">{item.help}</p>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
