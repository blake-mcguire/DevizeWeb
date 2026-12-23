"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { StepScene } from "@/components/sprint-scenes";
import { useReducedMotion } from "@/components/use-reduced-motion";
import { cn } from "@/lib/cn";
import { AXIS_DAYS, SPRINT_TIMELINE, planOnBoard } from "@/lib/sprint-timeline";
import css from "./sprint-roadmap.module.css";

/**
 * The Sprint as a project roadmap (Blake, 16 Dec 2026: "a Project roadmap similar to a Jira Board
 * that when they highlight the steps involved in the process it show the animation that helps
 * explain the process through visualization"), built from his sprint timeline spec (section 4).
 *
 * - The board: one row per step, with its days and a bar for when it happens across the Sprint.
 *   Bars before the chosen step are filled, the chosen one is purple, the ones after are dashed: the
 *   plan fills in up to where you are. On a phone the rows become one strip of five numbered steps
 *   on a line, as the spec has it ("the dots shrink but stay in one row").
 * - The animation of the chosen step sits right beside the board (under the strip on a phone), so
 *   both are in view together (Blake, 16 Dec 2026: with the animation under the board "you cannot
 *   see both at the same time").
 * - All three are one card (Blake, 16 Dec 2026: they "should be connected rather than being in
 *   seperate boxes"). The chosen row shares the animation's tint and the line between them opens
 *   at that row, so the row runs into its animation; the row's days, shaded down the calendar, carry
 *   on as a purple line into its copy.
 * - The step's copy sits under the calendar and beside the animation, short and in smaller type, so
 *   from a tablet up the calendar, the animation and the copy are in one view (Blake, 16 Dec 2026:
 *   "Its janky if you have to scroll to see the explanation of the step"). On a laptop the whole
 *   card fits under the site's header; on a phone the copy follows the animation, its headline and
 *   lead still in view with it.
 * - Moving the mouse onto a step (once it stays there), tapping it, or moving to it with the arrow
 *   keys chooses it; Step 1 is chosen at first. The steps are tabs, and the copy is their tab panel.
 * - Choosing a step plays its animation from the start. The first one waits, empty, until it is on
 *   screen. Pause shows the finished frame and Play starts it again; off screen, the loops wait.
 *   With motion turned off, and before the script runs, each shows its finished frame.
 */

const STEPS = SPRINT_TIMELINE.steps;
const BOARD = SPRINT_TIMELINE.board;
/** How long the mouse stays on a step before it chooses it, so passing over steps on the way somewhere else doesn't. */
const HOVER_MS = 150;
/** Mouse speed (px per ms) that counts as still on its way somewhere: the wait starts over until it slows down. */
const PASSING = 0.25;
/** How much of the animation must be on screen before it first plays. */
const IN_VIEW = 0.3;

// From a tablet up, the board's header and rows share one set of columns: the step, then the timeline.
const COLUMNS = "md:grid md:grid-cols-[minmax(0,9.5rem)_minmax(0,1fr)] lg:grid-cols-[minmax(0,12.5rem)_minmax(0,1fr)]";
const CARD = "rounded-xl border border-[rgba(15,13,51,0.12)] shadow-[0_24px_48px_-32px_rgba(15,13,51,0.45)]";
// The two halves of the card from a tablet up: the calendar with the chosen step's copy under it, then
// the chosen step's animation, the full height of both.
const HALVES = "md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:grid-rows-[auto_1fr]";
// The chosen step's tint: its row and its animation.
const TINT = "#F3EFE7";

export function SprintRoadmap({ className }: { className?: string }) {
  const [active, setActive] = useState(0);
  // How the last step was chosen: with the mouse or a tap, the step is announced; the keyboard lands
  // on the step itself, which already says which one it is.
  const [by, setBy] = useState<"pointer" | "key">("key");
  // True on the server and until the browser says otherwise, so the first paint is the finished frame.
  const reduced = useReducedMotion();
  // The animation first plays once it has been on screen; until then it waits on its first frame.
  const [seen, setSeen] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [paused, setPaused] = useState(false);
  // Counts Plays, so Play starts the animation again from the beginning.
  const [round, setRound] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const halves = useRef<HTMLDivElement>(null);
  const pane = useRef<HTMLElement>(null);
  // Where the chosen row meets the animation, so the line between them can open there.
  const [joint, setJoint] = useState<{ top: number; height: number } | null>(null);
  const hoverTimer = useRef(0);
  // The step the mouse is on, so small moves within it don't start its wait over.
  const hoverStep = useRef(-1);
  const lastMove = useRef(0);
  const id = useId();
  const tabId = (i: number) => `${id}-step-${i}`;
  const panelId = `${id}-panel`;

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const watch = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        setOnScreen(entry.isIntersecting);
        if (entry.isIntersecting && entry.intersectionRatio >= IN_VIEW) setSeen(true);
      },
      { threshold: [0, IN_VIEW] }
    );
    watch.observe(el);
    return () => {
      watch.disconnect();
      window.clearTimeout(hoverTimer.current);
    };
  }, []);

  // The opening follows the chosen row, and moves again whenever the card changes size.
  useEffect(() => {
    const box = halves.current;
    if (!box) return;
    const watch = new ResizeObserver(() => {
      const row = tabs.current[active]?.getBoundingClientRect();
      const side = pane.current?.getBoundingClientRect();
      if (row && side) setJoint({ top: row.top - side.top, height: row.height });
    });
    watch.observe(box);
    return () => watch.disconnect();
  }, [active]);

  const motion = !reduced && !paused;
  const step = STEPS[active];
  const announce = by === "pointer" ? `${step.label}: ${step.short}, ${step.days}` : "";

  const choose = (i: number, how: "pointer" | "key") => {
    window.clearTimeout(hoverTimer.current);
    setActive(i);
    setBy(how);
  };

  // Only a mouse that really moves onto a step, and slows down there, chooses it. When the page scrolls
  // under a still mouse, the browser reports the mouse entering steps it never moved to; and a mouse
  // drifting down the board on its way to the step's copy is still moving, so its wait keeps starting
  // over. A hand resting on the mouse makes small, slow moves, which leave the wait alone.
  const onStepMove = (e: PointerEvent, i: number) => {
    if (e.pointerType !== "mouse" || (!e.movementX && !e.movementY)) return;
    const gap = e.timeStamp - lastMove.current;
    lastMove.current = e.timeStamp;
    const passing = Math.hypot(e.movementX, e.movementY) / Math.max(gap, 1) > PASSING;
    if (hoverStep.current === i && !passing) return;
    hoverStep.current = i;
    window.clearTimeout(hoverTimer.current);
    if (i !== active) hoverTimer.current = window.setTimeout(() => choose(i, "pointer"), HOVER_MS);
  };
  const onStepLeave = () => {
    hoverStep.current = -1;
    window.clearTimeout(hoverTimer.current);
  };

  // The arrow keys move on from the step that has focus. Keys held with Alt, Ctrl or Cmd are the
  // browser's own (back, top of page), so they are left alone.
  const onKey = (e: KeyboardEvent, from: number) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const n = STEPS.length;
    const next: Record<string, number> = {
      ArrowRight: from + 1,
      ArrowDown: from + 1,
      ArrowLeft: from - 1,
      ArrowUp: from - 1,
      Home: 0,
      End: n - 1,
    };
    if (!(e.key in next)) return;
    e.preventDefault();
    const i = (next[e.key] + n) % n;
    choose(i, "key");
    tabs.current[i]?.focus();
  };

  const onPause = () => {
    if (paused) setRound((r) => r + 1);
    setPaused(!paused);
  };

  return (
    <div className={className}>
      <p className="mb-3 text-[0.9375rem] font-semibold text-[#47433E]">{SPRINT_TIMELINE.hint}</p>
      <div className={cn(CARD, "overflow-hidden bg-paper")}>
        <div className="flex items-center border-b border-[#DAD5CD] px-4 py-2 md:px-5">
          <p className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-5 w-5 rounded-md bg-gradient-to-br from-[#262A67] to-[#4F5CA6]" />
            <span className="font-bold text-[#1E1B17]">{BOARD.title}</span>
            <span className="rounded-md bg-[#F3EFE7] px-2 py-0.5 text-[0.8125rem] font-bold text-[#2E65C0]">{BOARD.view}</span>
          </p>
        </div>

        <div ref={halves} className={cn("grid grid-cols-1", HALVES)}>
          {/* The calendar */}
          <div className="flex min-w-0 flex-col md:col-start-1 md:row-start-1">
            <div
              aria-hidden="true"
              className={cn(COLUMNS, "hidden border-b border-[#DAD5CD] bg-[#F3EFE7]/60 text-[0.8125rem] font-bold text-[#5B5752]")}
            >
              <span className="py-2 pl-5">{BOARD.columns.step}</span>
              <span className="relative mr-5 min-h-9">
                <Grid />
                {AXIS_DAYS.slice(0, -1).map((day, i) => (
                  <span
                    key={day}
                    className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap pl-1.5"
                    style={{ left: `${(i / (AXIS_DAYS.length - 1)) * 100}%` }}
                  >
                    Day {day}
                  </span>
                ))}
              </span>
            </div>

            <div className="relative">
              {/* The chosen step's days, shaded down the whole calendar to its copy below. It slides to the next
                  step's days. */}
              <div aria-hidden="true" className={cn(COLUMNS, "pointer-events-none absolute inset-0 hidden")}>
                <span />
                <span className="relative mr-5">
                  <span
                    className="absolute inset-y-0 border-x border-[rgba(38,42,103,0.22)] bg-[rgba(79,92,166,0.08)] transition-[left,width] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none"
                    style={shade(planOnBoard(step.plan))}
                  />
                </span>
              </div>
              <div role="tablist" aria-label="The steps of the Sprint" className="grid grid-cols-5 md:flex md:flex-col">
                {STEPS.map((s, i) => {
                  const place = planOnBoard(s.plan);
                  const state = i < active ? "before" : i === active ? "now" : "after";
                  const fill = cn(
                    state === "now" && "bg-gradient-to-r from-[#262A67] to-[#4F5CA6] shadow-[0_0_0_3px_rgba(38,42,103,0.16)]",
                    state === "before" && "bg-[#AAC8FE]",
                    state === "after" && "border-[1.6px] border-dashed border-[#95B4ED] bg-paper"
                  );
                  return (
                    <button
                      key={s.short}
                      ref={(el) => {
                        tabs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      id={tabId(i)}
                      aria-selected={i === active}
                      aria-controls={panelId}
                      aria-label={`${s.label}: ${s.short}, ${s.days}`}
                      tabIndex={i === active ? 0 : -1}
                      onClick={() => choose(i, "pointer")}
                      onPointerMove={(e) => onStepMove(e, i)}
                      onPointerLeave={onStepLeave}
                      onKeyDown={(e) => onKey(e, i)}
                      className={cn(
                        COLUMNS,
                        // A phone: one cell of the strip, its number over its piece of the line.
                        "flex w-full min-w-0 cursor-pointer flex-col items-center gap-2 px-1 pb-2.5 pt-2.5 text-left transition-colors md:items-stretch md:gap-0 md:p-0",
                        "border-[#DAD5CD] md:border-b md:last:border-b-0",
                        "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#262A67]",
                        i === active
                          ? "bg-[#F3EFE7] shadow-[inset_0_3px_0_#262A67] md:shadow-[inset_3px_0_0_#262A67]"
                          : "hover:bg-[#F3EFE7]/60"
                      )}
                    >
                      <span className="flex min-w-0 items-center md:gap-3 md:py-0.5 md:pl-5 md:pr-3">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[0.875rem] font-bold md:h-6 md:w-6 md:text-[0.8125rem]",
                            state === "now" && "bg-gradient-to-br from-[#262A67] to-[#4F5CA6] text-white",
                            state === "before" && "bg-[#AAC8FE] text-[#0F0D33]",
                            state === "after" && "border-[1.6px] border-[#AAC8FE] bg-paper text-[#2E65C0]"
                          )}
                        >
                          {i + 1}
                        </span>
                        <span className="hidden min-w-0 md:block">
                          <span className="block text-[0.9375rem] font-bold leading-tight text-[#1E1B17]">{s.short}</span>
                          <span className="mt-0.5 block text-[0.8125rem] leading-tight text-[#5B5752]">{s.days}</span>
                        </span>
                      </span>
                      {/* 17 Dec 2026 (blind review): on a phone each number carries its step's name, not just 1 to 5.
                          The tab's own label already says it, so this copy is for the eye only. */}
                      <span
                        aria-hidden="true"
                        className="-mt-1 w-full text-center text-[0.6875rem] font-bold leading-tight text-[#1E1B17] max-[359px]:text-[0.625rem] md:hidden"
                      >
                        {s.short}
                      </span>
                      {/* The step's piece of the line on a phone; its bar on the board's timeline from a tablet up. */}
                      <span aria-hidden="true" className="relative h-2.5 w-full max-md:mt-auto md:mr-5 md:h-auto md:min-h-10 md:w-auto">
                        <Grid className="hidden md:block" />
                        {"at" in place ? (
                          <>
                            <span className={cn("absolute inset-0 rounded-full md:hidden", fill)} />
                            <span
                              className={cn(
                                "absolute top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[3px] md:block",
                                fill
                              )}
                              style={{ left: `${place.at * 100}%` }}
                            />
                          </>
                        ) : (
                          <span
                            className={cn(
                              "absolute inset-0 rounded-full md:inset-auto md:left-[var(--from)] md:top-1/2 md:h-[1.125rem] md:w-[var(--span)] md:-translate-y-1/2",
                              fill
                            )}
                            style={
                              {
                                "--from": `calc(${place.start * 100}% + 2px)`,
                                "--span": `calc(${(place.end - place.start) * 100}% - 4px)`,
                              } as CSSProperties
                            }
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
            {/* On a phone the strip shows numbers only, so the chosen step is named under it. */}
            <Stacked
              active={active}
              pick={(s) => `${s.label}: ${s.short} · ${s.days}`}
              className="border-t border-[#DAD5CD] bg-[#F3EFE7] px-4 py-2.5 text-[0.875rem] font-bold leading-snug text-[#1E1B17] md:hidden"
            />
          </div>

          {/* The chosen step's animation, opening off its row, beside the calendar and the copy */}
          <figure
            ref={pane}
            className="relative flex min-w-0 flex-col bg-[#F3EFE7] px-4 pb-4 md:col-start-2 md:row-span-2 md:row-start-1 md:border-l md:border-[#DAD5CD] md:p-5"
          >
            {/* The line between the calendar and the animation opens where the chosen row meets it. */}
            {joint && (
              <span
                aria-hidden="true"
                className="absolute -left-px hidden w-px transition-[top,height] duration-300 ease-out motion-reduce:transition-none md:block"
                style={{ top: joint.top, height: joint.height, backgroundColor: TINT }}
              />
            )}
            <div className="flex min-h-10 items-center justify-between gap-3">
              {/* Every title is laid out, and only the chosen step's shows, so a longer one can't move what's under
                  it when the step changes. */}
              <Stacked active={active} className="text-[0.875rem] font-bold leading-snug text-[#2E65C0]" pick={(s) => s.scene.title} />
              {/* The way to stop the moving loops; there whenever motion is. */}
              <button
                type="button"
                onClick={onPause}
                aria-label={paused ? "Play the animation" : "Pause the animation"}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 rounded-full border border-[rgba(15,13,51,0.14)] bg-paper px-3 py-1 text-[0.8125rem] font-semibold leading-5 text-[#1E1B17] transition-colors hover:border-[#262A67] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#262A67]",
                  reduced && "invisible"
                )}
              >
                <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3 text-[#262A67]" fill="currentColor">
                  {paused ? (
                    <path d="M3 1.6v8.8L10.4 6z" />
                  ) : (
                    <>
                      <rect x="2" y="1.5" width="2.6" height="9" rx=".6" />
                      <rect x="7.4" y="1.5" width="2.6" height="9" rx=".6" />
                    </>
                  )}
                </svg>
                {paused ? "Play" : "Pause"}
              </button>
            </div>
            {/* The animation sits in the middle of whatever height there is. A very narrow stage (a small phone
                with large text) gets more height, so the longer scenes still fit. */}
            <div
              aria-hidden="true"
              ref={stage}
              className={cn(css.stage, "@container mt-3 flex flex-1 items-center", (!seen || !onScreen) && css.hold)}
            >
              <div className="relative h-[18rem] w-full @max-[15rem]:h-[22rem]">
                <StepScene key={`${active}-${round}`} show={step.scene.show} motion={motion} />
              </div>
            </div>
          </figure>

          {/* The chosen step's copy, under the calendar (after the animation on a phone). Every step's copy sits
              in the same place and only the chosen one shows, so the panel keeps the height of the longest and
              nothing moves when the step changes. */}
          <div
            role="tabpanel"
            id={panelId}
            aria-labelledby={tabId(active)}
            tabIndex={0}
            className="relative grid min-w-0 border-t border-[#DAD5CD] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#262A67] md:col-start-1 md:row-start-2"
          >
            {/* The chosen step's days, carried down from the calendar as a purple line along the top. */}
            <div aria-hidden="true" className={cn(COLUMNS, "pointer-events-none absolute inset-x-0 -top-px z-10 hidden h-[3px]")}>
              <span />
              <span className="relative mr-5">
                <span
                  className="absolute inset-y-0 rounded-full bg-gradient-to-r from-[#262A67] to-[#4F5CA6] transition-[left,width] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none"
                  style={shade(planOnBoard(step.plan))}
                />
              </span>
            </div>
            {STEPS.map((s, i) => (
              <div key={s.short} aria-hidden={i !== active} className={cn("col-start-1 row-start-1 min-w-0", i !== active && "invisible")}>
                <StepCopy step={s} />
              </div>
            ))}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {announce}
        </p>
      </div>
    </div>
  );
}

/** Where the shading for a step's days sits on the timeline: over its bar, or a narrow band around its diamond. */
function shade(place: ReturnType<typeof planOnBoard>): CSSProperties {
  if ("at" in place) return { left: `calc(${place.at * 100}% - 0.875rem)`, width: "1.75rem" };
  return {
    left: `${place.start * 100}%`,
    width: `${(place.end - place.start) * 100}%`,
  };
}

/** One line from every step, laid in the same place so the tallest sets the height, with only the chosen step's showing. */
function Stacked({ active, pick, className }: { active: number; pick: (s: (typeof STEPS)[number]) => string; className?: string }) {
  return (
    <span className={cn("grid min-w-0", className)}>
      {STEPS.map((s, i) => (
        <span key={s.short} aria-hidden={i !== active} className={cn("col-start-1 row-start-1", i !== active && "invisible")}>
          {pick(s)}
        </span>
      ))}
    </span>
  );
}

/** The timeline's column lines, one at the start of each column after the first. */
function Grid({ className }: { className?: string }) {
  return (
    <>
      {AXIS_DAYS.slice(1, -1).map((day, i) => (
        <span
          key={day}
          aria-hidden="true"
          className={cn("absolute inset-y-0 w-px bg-[#DAD5CD]", className)}
          style={{ left: `${((i + 1) / (AXIS_DAYS.length - 1)) * 100}%` }}
        />
      ))}
    </>
  );
}

// What the step entails, plainly (Blake, 16 Dec 2026: the section should clarify "what the process would
// look like for the business, what is needed, assets produced from the process"): a headline, what happens,
// then what we need from you with your time, beside what you get with your cost. Side by side from a
// small tablet up; on a phone, one under the other.
function StepCopy({ step }: { step: (typeof STEPS)[number] }) {
  return (
    <div className="px-5 py-3">
      <h3 className="font-[family-name:var(--font-display)] text-[1.25rem] leading-[1.2] text-[#1E1B17] [text-wrap:pretty] lg:text-[1.375rem]">
        {step.headline}
      </h3>
      <p className="mt-1.5 text-[0.9375rem] leading-snug text-[#47433E]">{step.lead}</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <Part label="What we need from you" items={step.needs} foot="Your time" value={step.time} />
        <Part label="What you get" items={step.gets} foot="Your cost" value={step.cost.value} note={step.cost.note} tint />
      </div>
    </div>
  );
}

/** One half of what a step asks and gives: its list, then your time or your cost under it. */
function Part({
  label,
  items,
  foot,
  value,
  note,
  tint,
}: {
  label: string;
  items: readonly string[];
  foot: string;
  value: string;
  note?: string;
  tint?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col rounded-lg border px-3 py-2",
        tint ? "border-[#DAD5CD] bg-[#F3EFE7]" : "border-[#DAD5CD] bg-[#F3EFE7]/60"
      )}
    >
      <p className="text-[0.8125rem] font-bold uppercase tracking-[0.06em] text-[#2E65C0]">{label}</p>
      <ul className="mt-1 flex-1 space-y-0.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-[0.875rem] leading-snug text-[#1E1B17]">
            <span aria-hidden="true" className="mt-[0.4375rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2E65C0]" />
            <span className="min-w-0">{item}</span>
          </li>
        ))}
      </ul>
      <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2 border-t border-[rgba(38,42,103,0.12)] pt-1.5">
        <span className="text-[0.8125rem] font-bold uppercase tracking-[0.06em] text-[#5B5752]">{foot}</span>
        <span className="text-[1rem] font-extrabold leading-snug text-[#1E1B17]">{value}</span>
        {note && <span className="text-[0.8125rem] leading-snug text-[#47433E]">{note}</span>}
      </p>
    </div>
  );
}
