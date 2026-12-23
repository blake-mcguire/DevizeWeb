"use client";

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "@/lib/cn";
import type { Potential, WorkflowStep } from "@/lib/industries";

/**
 * One job through a trade, drawn as a flow chart (Blake, 17 Dec 2026: "a flow chart they can interact
 * with and hover over each node in the flow to see the description as well as the automation
 * potential for the section so they can see there business processes mapped out as a system").
 *
 * - Each step is a box on one line, joined by arrows, with a line from the last step back to the
 *   first: the next job starts the loop again. Each box is shaded by its automation potential (the
 *   legend says which shade is which, and each box also says it in words), so the whole system reads
 *   at a glance: where AI can run most of the work, and where a person has to stay in it.
 * - Moving the mouse onto a box (once it stays there), clicking or tapping it, or moving to it with the
 *   keyboard opens its card under the chart, with a point at that box: what happens at the step, who
 *   does it and what it runs on, where it gets stuck, what AI can take on, and its automation
 *   potential. Step 1 is open at first, so the chart and one card are always in view together.
 * - Under a laptop's width the boxes stack, top to bottom, and the open box's card sits right under it.
 *   There a box opens only on a click or tap: opening on hover would move the boxes under the mouse.
 * - From a laptop up every card is laid out in the same place, the hidden ones invisible, so the page
 *   below doesn't jump as the card changes. Every card's words are in the page's HTML for search, and
 *   every card prints, each under its box.
 *
 * The steps are our own reasoning about a typical business of this kind, not a measurement (see
 * src/lib/industries.ts). DRAFT: for Blake.
 */

/** How long the mouse stays on a box before it opens, so passing over boxes on the way somewhere else doesn't. */
const HOVER_MS = 150;
/** Mouse speed (px per ms) that counts as still on its way somewhere: the wait starts over until it slows down. */
const PASSING = 0.25;
/** The space between boxes, where the arrows go. Keep in step with lg:gap-x-10. */
const GAP = "2.5rem";
/** The width the boxes sit side by side from, where hover opens them. Keep in step with the lg: classes. */
const SIDE_BY_SIDE = "(min-width: 64rem)";

/** What each level means, in the card and the legend. DRAFT: for Blake. */
export const POTENTIAL: Record<Potential, { label: string; short: string; line: string }> = {
  high: { label: "High", short: "AI runs most of it", line: "AI can run most of this step. A person checks the exceptions." },
  medium: { label: "Medium", short: "AI drafts, a person decides", line: "AI can prepare a good part of this step. A person reviews it and decides." },
  low: { label: "Low", short: "A person does the core work", line: "The heart of this step needs a person. AI helps around the edges." },
};

const LEVELS: Potential[] = ["high", "medium", "low"];

/** Each level's box. High is the brand's own purple, so the most automatable steps stand out. */
const BOX: Record<Potential, string> = {
  high: "border-transparent bg-[linear-gradient(140deg,#262A67,#4F5CA6)] text-white",
  medium: "border-[#AAC8FE] bg-[#E7EFFE] text-[var(--color-ink)]",
  low: "border-[rgba(15,13,51,0.16)] bg-paper text-[var(--color-ink)]",
};
/** The same shades as small swatches, for the legend. */
const SWATCH: Record<Potential, string> = {
  high: "border-transparent bg-[linear-gradient(140deg,#262A67,#4F5CA6)]",
  medium: "border-[#AAC8FE] bg-[#E7EFFE]",
  low: "border-[rgba(15,13,51,0.28)] bg-paper",
};

/** Three bars, filled up to the level, like a signal meter. Shown beside the level's name, never alone. */
function Meter({ level, onDark = false, className }: { level: Potential; onDark?: boolean; className?: string }) {
  const filled = level === "high" ? 3 : level === "medium" ? 2 : 1;
  return (
    <span aria-hidden="true" className={cn("inline-flex items-end gap-[3px]", className)}>
      {[0, 1, 2].map((b) => (
        <span
          key={b}
          className={cn(
            "w-[4px] rounded-[1px]",
            b === 0 ? "h-[6px]" : b === 1 ? "h-[9px]" : "h-[12px]",
            b < filled ? (onDark ? "bg-white" : "bg-[#2E65C0]") : onDark ? "bg-white/35" : "bg-[rgba(15,13,51,0.15)]"
          )}
        />
      ))}
    </span>
  );
}

/** The arrow from one box to the next, in the gap between them (a laptop and up). */
function ArrowRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 12" className="absolute top-1/2 hidden h-3 -translate-y-1/2 text-[#262A67] lg:block" style={{ left: "100%", width: GAP }} preserveAspectRatio="none">
      <path d="M5 6h26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M29 1.5 35 6l-6 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The arrow down to the next box, when the boxes stack. */
function ArrowDown() {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 28" className="mx-auto my-1.5 h-7 w-3 text-[#262A67] lg:hidden">
      <path d="M6 2v20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M1.5 18 6 24l4.5-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function JobFlow({ steps, className }: { steps: readonly WorkflowStep[]; className?: string }) {
  const [active, setActive] = useState(0);
  // How the last box was opened: with the mouse or a tap, the card is announced; the keyboard lands on
  // the box itself, which already says which one it is.
  const [by, setBy] = useState<"pointer" | "key">("key");
  const boxes = useRef<(HTMLButtonElement | null)[]>([]);
  const hoverTimer = useRef<number | undefined>(undefined);
  const hoverStep = useRef(-1);
  const lastMove = useRef(0);
  const id = useId();
  const n = steps.length;

  const choose = (i: number, how: "pointer" | "key") => {
    window.clearTimeout(hoverTimer.current);
    setActive(i);
    setBy(how);
  };

  // Only a mouse that really moves onto a box, and slows down there, opens it. When the page scrolls
  // under a still mouse, the browser reports the mouse entering boxes it never moved to; and a mouse
  // crossing the chart on its way somewhere is still moving, so its wait keeps starting over.
  const onMove = (e: PointerEvent, i: number) => {
    if (e.pointerType !== "mouse" || (!e.movementX && !e.movementY) || !window.matchMedia(SIDE_BY_SIDE).matches) return;
    const gap = e.timeStamp - lastMove.current;
    lastMove.current = e.timeStamp;
    const passing = Math.hypot(e.movementX, e.movementY) / Math.max(gap, 1) > PASSING;
    if (hoverStep.current === i && !passing) return;
    hoverStep.current = i;
    window.clearTimeout(hoverTimer.current);
    if (i !== active) hoverTimer.current = window.setTimeout(() => choose(i, "pointer"), HOVER_MS);
  };
  const onLeave = () => {
    hoverStep.current = -1;
    window.clearTimeout(hoverTimer.current);
  };

  // The arrow keys move along the flow from the box that has focus, and open where they land. Keys held
  // with Alt, Ctrl or Cmd are the browser's own, so they are left alone.
  const onKey = (e: KeyboardEvent, from: number) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const next: Record<string, number> = { ArrowRight: from + 1, ArrowDown: from + 1, ArrowLeft: from - 1, ArrowUp: from - 1, Home: 0, End: n - 1 };
    if (!(e.key in next)) return;
    e.preventDefault();
    const i = Math.min(n - 1, Math.max(0, next[e.key]));
    choose(i, "key");
    boxes.current[i]?.focus();
  };

  const step = steps[active];
  const announce = by === "pointer" ? `Step ${active + 1}, ${step.step}. Automation potential: ${POTENTIAL[step.potential].label}.` : "";
  // From a laptop up: the centre of box i, across the full width of the chart, for the card's point.
  const centre = (i: number) => `calc((100% - ${n - 1} * ${GAP}) / ${n} * ${i + 0.5} + ${i} * ${GAP})`;
  // The line back from the last box to the first starts and ends at their centres.
  const inset = `calc((100% - ${n - 1} * ${GAP}) / ${2 * n})`;

  return (
    <div className={className}>
      <div className="flex flex-col gap-x-8 gap-y-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Hover works only with a mouse, and only where the boxes sit side by side. */}
        <p className="text-[0.9375rem] font-semibold text-[var(--color-ink-soft)] print:hidden">
          <span className="hidden lg:pointer-fine:inline">Hover over a step</span>
          <span className="lg:pointer-fine:hidden">Choose a step</span> to see what happens there and how much of it AI can take on.
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--color-ink-soft)]">
          <span className="font-bold text-[var(--color-ink)]">Automation potential</span>
          {LEVELS.map((level) => (
            <span key={level} className="inline-flex items-center gap-2">
              <span aria-hidden="true" className={cn("h-3.5 w-5 rounded-[4px] border", SWATCH[level])} />
              <span>
                <span className="font-semibold text-[var(--color-ink)]">{POTENTIAL[level].label}</span>: {POTENTIAL[level].short}
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-col lg:mt-4 lg:grid lg:gap-x-10" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {/* The loop: from the last step back over the top to the first. */}
        <div aria-hidden="true" className="relative hidden h-10 lg:mb-2 lg:block lg:[grid-column:1/-1] lg:[grid-row:1]" style={{ marginInline: inset }}>
          <div className="absolute inset-x-0 bottom-1 top-3 rounded-t-xl border-x-2 border-t-2 border-dashed border-[#4F5CA6]" />
          <svg viewBox="0 0 12 10" className="absolute bottom-0 left-0 h-2.5 w-3 -translate-x-1/2 text-[#4F5CA6]">
            <path d="M1 1.5 6 8l5-6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="absolute left-1/2 top-0 -translate-x-1/2 bg-paper px-3 text-[0.8125rem] font-semibold leading-6 text-[#2E65C0]">Then the next job starts again at step 1</span>
        </div>

        {steps.map((s, i) => {
          const open = i === active;
          const panel = `${id}-card-${i}`;
          const level = POTENTIAL[s.potential];
          return (
            <div key={s.step} className="contents">
              <div className="relative lg:[grid-column:var(--col)] lg:[grid-row:2]" style={{ "--col": i + 1 } as CSSProperties}>
                <button
                  ref={(el) => {
                    boxes.current[i] = el;
                  }}
                  type="button"
                  id={`${id}-box-${i}`}
                  aria-expanded={open}
                  aria-controls={panel}
                  // A keyboard press on the box is a click with no clicks counted: it isn't announced.
                  onClick={(e) => choose(i, e.detail === 0 ? "key" : "pointer")}
                  // Only a keyboard focus opens a box. A click focuses it too, and the browser focuses it
                  // again when the window comes back, which mustn't swap out a card opened since by hover.
                  onFocus={(e) => {
                    if (e.currentTarget.matches(":focus-visible")) choose(i, "key");
                  }}
                  onPointerMove={(e) => onMove(e, i)}
                  onPointerLeave={onLeave}
                  onKeyDown={(e) => onKey(e, i)}
                  className={cn(
                    "flex h-full w-full cursor-pointer flex-col rounded-xl border px-4 py-3 text-left motion-safe:transition-[box-shadow,translate]",
                    // Its own mark for keyboard focus, inside the box in the box's text colour, so it can't be
                    // taken for the open ring outside it and still shows in forced colours.
                    "outline-none focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-current focus-visible:outline-solid",
                    "print-keep",
                    BOX[s.potential],
                    open ? "shadow-[0_0_0_3px_var(--color-paper),0_0_0_6px_#262A67] lg:-translate-y-0.5" : "hover:shadow-[0_0_0_3px_var(--color-paper),0_0_0_5px_#90B2F0]"
                  )}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className={cn("font-[family-name:var(--font-display)] text-[1.5rem] leading-none", s.potential === "high" ? "text-white/90" : "brand-text-gradient")}>{i + 1}</span>
                    <span className={cn("inline-flex items-center gap-1.5 text-[0.75rem] font-bold uppercase tracking-[0.06em]", s.potential === "high" ? "text-white" : "text-[#2E65C0]")}>
                      <Meter level={s.potential} onDark={s.potential === "high"} />
                      <span>
                        <span className="sr-only">Automation potential: </span>
                        {level.label}
                      </span>
                    </span>
                  </span>
                  <span className="mt-2 text-[1rem] font-extrabold leading-snug tracking-[-0.02em]">{s.step}</span>
                  <span className={cn("mt-1 text-[0.8125rem] leading-snug", s.potential === "high" ? "text-white/90" : "text-[var(--color-ink-soft)]")}>{s.who}</span>
                </button>
                {i < n - 1 && <ArrowRight />}
              </div>

              <div
                id={panel}
                role="region"
                aria-labelledby={`${id}-box-${i}`}
                aria-hidden={!open}
                className={cn("print-keep relative mt-3 lg:mt-4 lg:[grid-column:1/-1] lg:[grid-row:3]", open ? "block" : "hidden lg:invisible lg:block print:block print:visible")}
              >
                {/* The point at its box: on the card's top edge, under the box's centre. */}
                <span
                  aria-hidden="true"
                  className="absolute -top-[7px] left-8 h-3.5 w-3.5 rotate-45 border-l border-t border-[rgba(15,13,51,0.14)] bg-paper lg:left-[var(--at)] lg:-translate-x-1/2"
                  style={{ "--at": centre(i) } as CSSProperties}
                />
                <div className="rounded-xl border border-[rgba(15,13,51,0.14)] bg-paper px-5 py-4 shadow-[0_24px_48px_-32px_rgba(15,13,51,0.45)] md:px-6">
                  <div className="flex flex-col gap-x-6 gap-y-2 md:flex-row md:items-start md:justify-between">
                    <h3 className="text-[1.125rem] font-extrabold leading-snug tracking-[-0.025em] text-[var(--color-ink)]">
                      <span className="text-[#2E65C0]">Step {i + 1}.</span> {s.step}
                    </h3>
                    <div className="shrink-0 text-sm md:max-w-[19rem] md:text-right">
                      <p className="inline-flex items-center gap-2 font-bold text-[var(--color-ink)]">
                        <Meter level={s.potential} />
                        Automation potential: {level.label}
                      </p>
                      <p className="mt-0.5 leading-snug text-[var(--color-ink-soft)]">{level.line}</p>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-x-8 gap-y-3 border-t border-[#DAD5CD] pt-3 text-[0.9375rem] leading-[1.55] md:grid-cols-3">
                    <div>
                      <p className="text-sm font-bold text-[var(--color-ink)]">What happens</p>
                      <p className="mt-0.5 text-[var(--color-ink-soft)]">{s.does}</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[var(--color-ink)]">Where it gets stuck</p>
                      <p className="mt-0.5 text-[var(--color-ink-soft)]">{s.stuck}</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#2E65C0]">What AI can take on</p>
                      <p className="mt-0.5 text-[var(--color-ink-soft)]">{s.ai}</p>
                    </div>
                  </div>
                  {/* Who does the step and what it runs on: the people and systems the job passes through. */}
                  <dl className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#DAD5CD] pt-3 text-sm">
                    <div className="flex gap-2">
                      <dt className="font-semibold text-[var(--color-ink)]">Who:</dt>
                      <dd className="text-[var(--color-ink-soft)]">{s.who}</dd>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                      <dt className="font-semibold text-[var(--color-ink)]">Runs on:</dt>
                      {s.tools.map((t) => (
                        <dd key={t} className="rounded-full bg-[#F3EFE7] px-2.5 py-0.5 text-[0.8125rem] font-semibold text-[#47433E]">
                          {t}
                        </dd>
                      ))}
                    </div>
                  </dl>
                </div>
              </div>

              {i < n - 1 && <ArrowDown />}
            </div>
          );
        })}

        {/* When the boxes stack, the loop back is a line under the last one. */}
        <p className="mt-4 flex items-center gap-2 text-[0.8125rem] font-semibold text-[#2E65C0] lg:sr-only">
          <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4">
            <path d="M13 3v4a3 3 0 0 1-3 3H3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M6 7 3 10l3 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Then the next job starts again at step 1.
        </p>
      </div>

      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </div>
  );
}
