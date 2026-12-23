"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SEQUENCE, splitLabel, stepSentence, type Step } from "@/lib/runs-on-its-own";

/**
 * "Runs on its own" (design plan, 16 Dec 2026; storyboarded in Hera and built here as Blake asked:
 * "using the brand kit. it should also seamlessly lay onto the page"). One example client request
 * runs through the four systems with no one typing, drawn as the branch mark from the Devize logo:
 * one trunk, four branches, ring nodes at the tips. A grey branch is still typed in by hand; a lit
 * one runs on its own, in the brand gradient, with the tool it now runs in.
 *
 * It sits straight on the section's own background (no box, no frame), so it reads as part of the
 * page. Colours and type are the brand kit's: brand purple #262a67, the #191A49 to #4f5ca6
 * gradient, periwinkle #8db0f7, ink #1e1b17, Inter.
 *
 * How it moves (the plan's build rules, and Blake on 16 Dec 2026: "should auto play and highlight
 * the card that its on as the node is brightened. and the it should pop out and have some depth
 * added to the card"):
 * - The page loads on the lit end frame, which tells the whole story as a still. That is what
 *   anyone with motion turned off sees, and what shows before the script runs.
 * - Once it is on screen, it plays on its own and keeps looping (SEQUENCE): all grey, then one
 *   branch at a time, then the end frame held, then back to grey. As each node lights, the matching
 *   card in the same section (marked data-system-card) lifts out with a shadow; the page styles
 *   that from the card's data-active attribute.
 * - It stops when it scrolls off screen and carries on when it comes back. Pause stops it until
 *   Play is pressed, wherever the visitor scrolls.
 * - Only line drawing, opacity and small moves. Every label and event is real text, and the whole
 *   story is repeated as a list for screen readers. Nothing in it changes size, so nothing on the
 *   page shifts.
 */

type Copy = {
  start: string;
  events: readonly (readonly string[])[];
  caption: string;
  srIntro: string;
  play: string;
  pause: string;
};

// The brand kit's colours, plus two greys for the parts still done by hand.
const INK = "#1e1b17";
const BRAND = "#262a67";
const LILAC = "#8db0f7";
const GREY_LINE = "#bfbab4";
const GREY_ICON = "#857f77";
// The grey step numbers are text, so they need 4.5:1 on the section's #f3efe7 (this is about 6:1).
const GREY_TEXT = "#5b5752";

// The drawing, in a 400 x 262 box: four columns, ring nodes at y 104, the trunk's foot at y 258.
// The diagonals rise at about 35 degrees, as in the logo's mark.
const COLS = [50, 150, 250, 350] as const;
const NODE_Y = 104;
const GREY_PATHS = ["M200 258V164", "M200 209L50 104", "M200 164L150 129V104", "M200 164L250 129V104", "M200 209L350 104"];
const LIT_PATHS = ["M200 258V209L50 104", "M200 258V164L150 129V104", "M200 258V164L250 129V104", "M200 258V209L350 104"];

// Timing within a step: the branch draws up from the trunk, its node and tool light as it lands,
// then the events appear one by one.
const DRAW_MS = 900;
const NODE_DELAY = 700;
const EVENT_DELAYS = [950, 1350, 1750];

// Line icons on a 24-unit grid, one weight with round ends, like the logo's strokes.
const ICONS: Record<"hand" | "inbox" | "folder" | "bill" | "phone", ReactNode> = {
  hand: (
    <>
      <circle cx="8.5" cy="7" r="3.2" />
      <path d="M2.8 19.8c0-3.5 2.6-5.9 5.7-5.9 1.1 0 2.1.3 3 .8" />
      <circle cx="17" cy="16.5" r="4.4" />
      <path d="M17 14.3v2.4l1.6 1" />
    </>
  ),
  inbox: (
    <>
      <path d="M3.5 13.5 6 5.5h12l2.5 8v5.5h-17z" />
      <path d="M3.5 13.5h5l1.3 2.3h4.4l1.3-2.3h5" />
    </>
  ),
  folder: <path d="M3.5 6h6l2 2.4h9V19h-17z" />,
  bill: (
    <>
      <path d="M6 3.5h8.5l4 4v13H6z" />
      <path d="M14.5 3.5v4h4" />
      <path d="M12.3 10v7.5" />
      <path d="M14.2 11.6c-.3-.7-1.1-1.1-2-1.1-1.2 0-2 .6-2 1.5 0 2.1 4.1 1.1 4.1 3.1 0 .9-.9 1.5-2.1 1.5-1 0-1.8-.4-2.1-1.1" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="2.8" width="10" height="18.4" rx="2.2" />
      <path d="M11 17.8h2" />
    </>
  ),
};
const TOOLS = ["inbox", "folder", "bill", "phone"] as const;

// Where each step's events sit above the drawing: the middle two centred on their branch, the outer
// two held to the edge on their side, so none runs off the edge on a narrow phone.
const GROUP_PLACE = [
  "left-0 items-start",
  "left-[37.5%] w-max -translate-x-1/2 items-center",
  "left-[62.5%] w-max -translate-x-1/2 items-center",
  "right-0 items-end",
];

type Run = "idle" | "running" | "paused";

function Check() {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 6.4 5 8.8l4.6-5.6" />
    </svg>
  );
}

// Motion is off for anyone who asks for less of it, followed live. The server, and the first paint
// before the script runs, count as "off", so they show the still end frame.
const REDUCED = "(prefers-reduced-motion: reduce)";
const watchReduced = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const reducedNow = () => window.matchMedia(REDUCED).matches;
const reducedOnServer = () => true;

// How much of the drawing must be on screen for it to play.
const IN_VIEW = 0.35;

export function RunsOnItsOwn({ labels, copy, className }: { labels: readonly string[]; copy: Copy; className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const controls = useRef<{ toggle(): void } | null>(null);
  // One gradient id per copy on the page (a shared id paints from the first copy only).
  const gradId = `roo-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const reduced = useSyncExternalStore(watchReduced, reducedNow, reducedOnServer);

  // The server and the first paint show the end frame, with nothing moving.
  const [step, setStep] = useState<Step>(4);
  const [animate, setAnimate] = useState(false);
  const [motionOK, setMotionOK] = useState(false);
  const [run, setRun] = useState<Run>("idle");
  // Whether enough of the drawing is on screen to play. A card is lifted only then, so no card
  // stays lifted after the visitor has scrolled away from the drawing (on one column they part).
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    // With motion off, the render below shows the still end frame; the cleanup of any run before this has stopped it.
    if (!root || reduced) return;

    // idle: not started yet. running: playing. paused: stopped off screen, or by the Pause button.
    let state: Run = "idle";
    let timer = 0;
    let cursor = 0;
    let deadline = 0;
    // Time left on the current step: the grey frame's full hold before the first play.
    let remaining = SEQUENCE[0].hold;
    let inView = false;
    // Pause was pressed: it stays stopped until Play, wherever the visitor scrolls.
    let held = false;
    let resetFrame = 0;

    const setState = (next: Run) => {
      state = next;
      setRun(next);
    };
    const schedule = (ms: number) => {
      window.clearTimeout(timer);
      deadline = performance.now() + ms;
      timer = window.setTimeout(advance, ms);
    };
    // The next step, and after the held end frame, back to the start: it loops while it is on screen.
    function advance() {
      cursor = (cursor + 1) % SEQUENCE.length;
      setStep(SEQUENCE[cursor].step);
      schedule(SEQUENCE[cursor].hold);
    }
    const go = () => {
      setState("running");
      schedule(remaining);
    };
    const stop = () => {
      window.clearTimeout(timer);
      remaining = Math.max(0, deadline - performance.now());
      setState("paused");
    };
    const play = () => {
      held = false;
      if (state !== "running") go();
    };
    const pause = () => {
      held = true;
      if (state === "running") stop();
    };
    // The button acts on this run's own state, never on a label left over from an earlier run.
    controls.current = { toggle: () => (state === "running" ? pause() : play()) };

    const seen = new IntersectionObserver(
      (entries) => {
        // One element is watched, so the newest entry is where it is now.
        const entry = entries[entries.length - 1];
        if (!entry) return;
        inView = entry.isIntersecting && entry.intersectionRatio >= IN_VIEW;
        setOnScreen(inView);
        if (inView && !held && state !== "running") go();
        else if (!inView && state === "running") stop();
      },
      { threshold: [0, IN_VIEW] }
    );

    // Start from the grey frame, with no transition, then let every later change move.
    setMotionOK(true);
    setRun("idle");
    setOnScreen(false);
    setAnimate(false);
    setStep(SEQUENCE[0].step);
    resetFrame = requestAnimationFrame(() => {
      resetFrame = requestAnimationFrame(() => {
        setAnimate(true);
        seen.observe(root);
      });
    });
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(resetFrame);
      seen.disconnect();
      controls.current = null;
    };
  }, [reduced]);

  // With motion off: the lit end frame, nothing moving, no play button, no card lifted.
  const shown: Step = reduced ? 4 : step;
  const moving = animate && !reduced;
  const canPlay = motionOK && !reduced;
  // The card whose node is lit last (none on the grey frame); the end frame keeps the last card up.
  // Pause keeps it up, since the drawing and the card still match; leaving the drawing drops it.
  const activeCard = canPlay && onScreen ? shown - 1 : -1;

  // Lift the matching card. The cards belong to the page, so this marks them and the page's own
  // classes draw the lift, timed to land as the node lights.
  useEffect(() => {
    const cards = rootRef.current?.closest("section")?.querySelectorAll<HTMLElement>("[data-system-card]");
    if (!cards) return;
    cards.forEach((card, i) => {
      card.dataset.active = String(i === activeCard);
    });
    return () => cards.forEach((card) => delete card.dataset.active);
  }, [activeCard]);

  const lit = (branch: number) => shown >= branch + 1;
  const ease = "cubic-bezier(.4,0,.2,1)";
  // Fades in after `delay`. Fades out after `offDelay`, which is 0 for anything going back a step,
  // so that never lags; a grey layer handing over to its lit one waits for it, so they cross-fade.
  const fade = (on: boolean, delay = 0, ms = 450, offDelay = 0): CSSProperties => ({
    opacity: on ? 1 : 0,
    transition: moving ? `opacity ${ms}ms ${ease} ${on ? delay : offDelay}ms` : "none",
  });
  const rise = (on: boolean, delay = 0): CSSProperties => ({
    opacity: on ? 1 : 0,
    transform: on ? "none" : "translateY(6px)",
    transition: moving ? `opacity 400ms ${ease} ${on ? delay : 0}ms, transform 400ms ${ease} ${on ? delay : 0}ms` : "none",
  });

  const onButton = () => controls.current?.toggle();

  return (
    <div ref={rootRef} className={cn("w-full max-w-[27rem]", className)}>
      {/* The button comes first, so it stays in view on a short screen while the drawing is held beside the
          cards. The row keeps its height with or without it. It is the way to stop the looping motion, so it
          is there whenever the motion is. (Blake, 16 Dec 2026: the "Example" tag that sat beside it is gone.) */}
      <div className="mb-4 flex min-h-9 items-center">
        {canPlay ? (
          <button
            type="button"
            onClick={onButton}
            className="inline-flex items-center gap-2 rounded-full border leading-5 border-[rgba(15,13,51,0.14)] bg-paper px-3.5 py-1.5 text-[0.875rem] font-semibold text-[#1e1b17] transition-colors hover:border-[#262a67] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#262a67]"
          >
            <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3 text-[#262a67]" fill="currentColor">
              {run === "running" ? (
                <>
                  <rect x="2" y="1.5" width="2.6" height="9" rx=".6" />
                  <rect x="7.4" y="1.5" width="2.6" height="9" rx=".6" />
                </>
              ) : (
                <path d="M3 1.6v8.8L10.4 6z" />
              )}
            </svg>
            {run === "running" ? copy.pause : copy.play}
          </button>
        ) : null}
      </div>
      <figure className="m-0">
        {/* Each step's events, above its branch. Every group is always on the page, so nothing shifts. */}
        <div aria-hidden="true" className="relative h-[7.25rem]">
          <div className="absolute inset-x-0 bottom-3 flex justify-center">
            <span
              style={rise(shown === 0, 200)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-dashed border-[#b7b2ac] px-2.5 py-1 text-[0.8125rem] font-semibold leading-tight text-[#5b5752]"
            >
              {copy.start}
            </span>
          </div>
          {copy.events.map((events, i) => (
            <div key={i} className={cn("absolute bottom-3 flex max-w-[78%] flex-col gap-1.5", GROUP_PLACE[i])}>
              {i === 3 ? (
                <span
                  style={rise(shown === 4, EVENT_DELAYS[0])}
                  className="flex w-[15.5rem] max-w-full items-start gap-2 rounded-2xl border border-[rgba(15,13,51,0.12)] bg-paper px-3 py-2.5 text-left text-[0.8125rem] font-semibold leading-snug text-[#1e1b17]"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke={BRAND} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {ICONS.phone}
                  </svg>
                  {events[0]}
                </span>
              ) : (
                events.map((event, j) => {
                  const paid = i === 2 && j === events.length - 1;
                  const incoming = i === 0 && j === 0;
                  return (
                    <span
                      key={event}
                      style={rise(shown === i + 1, EVENT_DELAYS[j])}
                      className={cn(
                        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[0.8125rem] font-semibold leading-tight",
                        paid ? "border-[rgba(32,108,88,0.3)] bg-[#e8f6ee] text-[#206c58]" : "border-[rgba(15,13,51,0.12)] bg-paper text-[#1e1b17]"
                      )}
                    >
                      {incoming ? <span className="h-2 w-2 shrink-0 rounded-full bg-[#262a67]" /> : <span className={paid ? "text-[#206c58]" : "text-[#2e65c0]"}><Check /></span>}
                      {event}
                    </span>
                  );
                })
              )}
            </div>
          ))}
          {COLS.map((_, i) => (
            <span
              key={i}
              style={{ left: `${12.5 + 25 * i}%`, ...fade(shown === i + 1, NODE_DELAY) }}
              className="absolute bottom-0 h-3 w-[1.6px] -translate-x-1/2 bg-[#262a67]"
            />
          ))}
        </div>

        <svg viewBox="0 0 400 262" className="block h-auto w-full overflow-visible" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1="0" y1="258" x2="0" y2={NODE_Y}>
              <stop offset="0" stopColor="#191A49" />
              <stop offset="1" stopColor="#4f5ca6" />
            </linearGradient>
          </defs>

          {/* The four systems, as on the cards beside it. */}
          {labels.map((label, i) => {
            const [first, rest] = splitLabel(label);
            return (
              <text key={label} textAnchor="middle" fill={INK} fontSize="15" fontWeight="700" letterSpacing="-0.15">
                <tspan x={COLS[i]} y="16">{first}</tspan>
                <tspan x={COLS[i]} y="34">{rest}</tspan>
              </text>
            );
          })}

          {/* The tree: grey underneath, each branch drawn over in the gradient as it starts running on its own. */}
          {GREY_PATHS.map((d) => (
            <path key={d} d={d} fill="none" stroke={GREY_LINE} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          ))}
          {LIT_PATHS.map((d, i) => (
            <path
              key={d}
              d={d}
              pathLength={1}
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1 2"
              style={{ strokeDashoffset: lit(i) ? 0 : 1.02, transition: moving ? `stroke-dashoffset ${DRAW_MS}ms ${ease}` : "none" }}
            />
          ))}

          {/* Ring nodes, numbered to match the cards. */}
          {COLS.map((x, i) => (
            <g key={x}>
              <circle cx={x} cy={NODE_Y} r="10" strokeWidth="5" stroke={GREY_LINE} style={{ fill: "var(--color-surface-raised)" }} />
              <circle cx={x} cy={NODE_Y} r="10" strokeWidth="5" stroke={BRAND} fill={LILAC} style={fade(lit(i), NODE_DELAY - 100)} />
              <text x={x - 25} y={NODE_Y + 5} textAnchor="middle" fontSize="13" fontWeight="800" fill={GREY_TEXT} style={fade(!lit(i), 0, 300, NODE_DELAY - 100)}>
                {i + 1}
              </text>
              <text x={x - 25} y={NODE_Y + 5} textAnchor="middle" fontSize="13" fontWeight="800" fill={BRAND} style={fade(lit(i), NODE_DELAY - 100)}>
                {i + 1}
              </text>
            </g>
          ))}

          {/* By hand (a person on the clock) until the branch lights, then the tool it runs in. */}
          {COLS.map((x, i) => (
            <g key={x} transform={`translate(${x - 15} 47) scale(1.25)`} fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <g stroke={GREY_ICON} style={fade(!lit(i), 0, 300, NODE_DELAY)}>
                {ICONS.hand}
              </g>
              <g stroke={BRAND} style={fade(lit(i), NODE_DELAY)}>
                {ICONS[TOOLS[i]]}
              </g>
            </g>
          ))}
        </svg>

        <p className="sr-only">{copy.srIntro}</p>
        <ol className="sr-only">
          {labels.map((label, i) => (
            <li key={label}>{stepSentence(label, copy.events[i] ?? [])}</li>
          ))}
        </ol>
        <figcaption style={fade(shown === 4, 1100)} className="mt-3 text-[1.0625rem] font-extrabold leading-snug tracking-[-0.01em] text-[#1e1b17]">
          {copy.caption}
        </figcaption>
      </figure>
    </div>
  );
}
