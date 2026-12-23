import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import type { StepScene as Scene } from "@/lib/sprint-timeline";
import css from "./sprint-roadmap.module.css";

/**
 * The animation for each step of the Sprint roadmap (sprint-roadmap.tsx), drawn as the spec's
 * section 3 describes, in the brand: lilac and grey for the rest, the purple gradient for what
 * matters. No numbers anywhere in them: the bars and tiles are shapes (the spec's section 1).
 *
 * With `motion` off, each draws its finished frame and nothing moves. With it on, the entry plays
 * once from the moment the scene mounts (the roadmap mounts it again to replay it), and the loops
 * run until the roadmap holds or stops them.
 */
export function StepScene({ show, motion }: { show: Scene; motion: boolean }) {
  const play = (name: "pop" | "rise" | "fade" | "draw" | "growX" | "growY" | "scan" | "flow" | "travel" | "pulse", ...delays: number[]) =>
    motion
      ? { className: css[name], style: { animationDelay: delays.map((d) => `${d}ms`).join(", ") } as CSSProperties }
      : { className: "", style: {} };

  switch (show.kind) {
    case "map":
      return <BusinessMap show={show} play={play} />;
    case "shortlist":
      return <Shortlist show={show} play={play} />;
    case "scan":
      return <ScanToRoadmap show={show} play={play} />;
    case "running":
      return <AutomationRunning show={show} play={play} />;
    case "savings":
      return <SavingsKept show={show} play={play} />;
  }
}

type Play = (
  name: "pop" | "rise" | "fade" | "draw" | "growX" | "growY" | "scan" | "flow" | "travel" | "pulse",
  ...delays: number[]
) => {
  className: string;
  style: CSSProperties;
};
type Of<K extends Scene["kind"]> = Extract<Scene, { kind: K }>;

const GRADIENT = "bg-gradient-to-r from-[#330099] to-[#7a3fe5]";
const CARD = "rounded-lg border border-[#ddd7ea] bg-paper shadow-[0_6px_16px_-10px_rgba(21,11,58,0.35)]";

// ---------------------------------------------------------------------------------------------
// Step 1. Your business in the middle; around it, one kind of piece in each corner (systems, people,
// vendors, the work), each with a line drawn out to it, and then its pieces pop in one by one
// ---------------------------------------------------------------------------------------------

// The cards sit against the stage's top and bottom edges, so a card that wraps onto more lines grows
// toward the middle, never out of the stage. On a narrow stage (under 22rem: a phone, or a tablet's
// half) each kind shows two pieces, so no card reaches the middle.

const AROUND = [
  { x: 25, y: 17 },
  { x: 75, y: 17 },
  { x: 25, y: 83 },
  { x: 75, y: 83 },
] as const;

function BusinessMap({ show, play }: { show: Of<"map">; play: Play }) {
  const center = play("pop", 0);
  return (
    <div className="relative h-full w-full">
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {AROUND.map((p, i) => {
          const line = play("draw", 300 + i * 200);
          return (
            <line
              key={i}
              x1="50"
              y1="50"
              x2={p.x}
              y2={p.y}
              stroke="#b9a6ef"
              strokeWidth="0.6"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={line.className ? 1 : undefined}
              className={line.className}
              style={line.style}
            />
          );
        })}
      </svg>
      {show.groups.map((g, i) => {
        const card = play("pop", 300 + i * 200);
        return (
          <div
            key={g.title}
            className={cn(
              CARD,
              "absolute z-10 w-[46%] max-w-[13rem] -translate-x-1/2 px-2.5 py-2 @max-[22rem]:w-[48%] @max-[15rem]:px-1.5",
              AROUND[i].y < 50 ? "top-0" : "bottom-0",
              card.className
            )}
            style={{ left: `${AROUND[i].x}%`, ...card.style }}
          >
            <p className="flex items-center gap-1.5 text-[0.8125rem] font-bold leading-tight text-[#5a1fbf]">
              <Kind kind={g.kind} />
              {g.title}
            </p>
            <ul className="mt-1.5 flex flex-wrap gap-1">
              {g.pieces.map((piece, j) => {
                const chip = play("pop", 1200 + i * 120 + j * 160);
                return (
                  <li
                    key={piece}
                    className={cn(
                      "min-w-0 rounded-md border border-[#e2d9f6] bg-[#faf8fe] px-1.5 py-0.5 text-[0.8125rem] font-semibold leading-tight text-[#150b3a] @max-[15rem]:hyphens-auto @max-[15rem]:[overflow-wrap:anywhere] @max-[22rem]:px-1 @max-[22rem]:text-[0.75rem]",
                      j > 1 && "@max-[22rem]:hidden",
                      chip.className
                    )}
                    style={chip.style}
                  >
                    {piece}
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
      <div
        className={cn(
          GRADIENT,
          "absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg px-4 py-2.5 text-[0.9375rem] font-bold text-white shadow-[0_10px_24px_-10px_rgba(90,31,191,0.7)]",
          center.className
        )}
        style={center.style}
      >
        {show.center}
      </div>
    </div>
  );
}

/** A small mark for each kind of piece on the map. */
function Kind({ kind }: { kind: Of<"map">["groups"][number]["kind"] }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-3.5 w-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {kind === "systems" && (
        <>
          <rect x="2" y="2.5" width="12" height="8.5" rx="1.5" />
          <path d="M6 14h4M8 11v3" />
        </>
      )}
      {kind === "people" && (
        <>
          <circle cx="8" cy="5.5" r="2.75" />
          <path d="M2.75 14c.6-2.8 2.7-4.25 5.25-4.25s4.65 1.45 5.25 4.25" />
        </>
      )}
      {kind === "vendors" && (
        <>
          <path d="M3.5 1.75h9v12.5l-1.5-1-1.5 1-1.5-1-1.5 1-1.5-1-1.5 1z" />
          <path d="M6 5.5h4M6 8.5h4" />
        </>
      )}
      {kind === "work" && (
        <>
          <path d="M2.5 5.5h8.5M8.5 2.75 11.25 5.5 8.5 8.25" />
          <path d="M13.5 10.5H5M7.5 7.75 4.75 10.5 7.5 13.25" />
        </>
      )}
    </svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Step 2. The ideas found in your documents come in one by one, each with where we found it; its
// two scores grow (value and feasibility); then your call on each lands, one by one,
// as on Day 7. No figures on any of them
// ---------------------------------------------------------------------------------------------

const CALL = {
  yes: cn(GRADIENT, "text-white"),
  no: "border border-dashed border-[#b9a6ef] bg-paper text-[#5c5480]",
} as const;

function Shortlist({ show, play }: { show: Of<"shortlist">; play: Play }) {
  const lastBar = 800 + (show.ideas.length - 1) * 120 + 650;
  const legend = play("fade", 600);
  const tag = play("fade", lastBar + 300 + show.ideas.length * 300 + 200);
  // On a narrow stage the idea gets more of the row and the bars less, so each idea wraps less.
  const ROW =
    "grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_3.75rem] items-center gap-2.5 @max-[22rem]:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)_3.25rem] @max-[22rem]:gap-2 @max-[15rem]:gap-1.5";
  return (
    <div className="flex h-full flex-col">
      <div className={cn(ROW, "text-[0.8125rem] font-bold text-[#5c5480]")}>
        <p>{show.head}</p>
        <p className={cn("flex flex-wrap gap-x-2.5 gap-y-0.5", legend.className)} style={legend.style}>
          <span className="inline-flex items-center gap-1">
            <span aria-hidden="true" className={cn(GRADIENT, "h-2 w-3 rounded-full")} />
            {show.value}
          </span>
          <span className="inline-flex items-center gap-1">
            <span aria-hidden="true" className="h-2 w-3 rounded-full bg-[#b9a6ef]" />
            {show.feasibility}
          </span>
        </p>
      </div>
      <ul className="mt-2.5 flex flex-1 flex-col justify-between">
        {show.ideas.map((idea, i) => {
          const row = play("rise", i * 120);
          const value = play("growX", 800 + i * 120);
          const feasibility = play("growX", 880 + i * 120);
          const call = play("pop", lastBar + 300 + i * 300);
          return (
            <li key={idea.idea} className={cn(ROW, row.className)} style={row.style}>
              <span className="min-w-0 @max-[15rem]:hyphens-auto @max-[15rem]:[overflow-wrap:anywhere]">
                <span className="block text-[0.8125rem] font-semibold leading-tight text-[#150b3a]">{idea.idea}</span>
                <span className="mt-0.5 block text-[0.8125rem] leading-tight text-[#5c5480]">{idea.from}</span>
              </span>
              <span className="flex flex-col gap-1.5">
                <span className="relative h-2 rounded-full bg-[#efeaf9]">
                  <span
                    className={cn(GRADIENT, "absolute inset-y-0 left-0 rounded-full", value.className)}
                    style={{ width: `${idea.value * 100}%`, ...value.style }}
                  />
                </span>
                <span className="relative h-2 rounded-full bg-[#efeaf9]">
                  <span
                    className={cn("absolute inset-y-0 left-0 rounded-full bg-[#b9a6ef]", feasibility.className)}
                    style={{ width: `${idea.feasibility * 100}%`, ...feasibility.style }}
                  />
                </span>
              </span>
              <span
                className={cn("rounded-full py-1 text-center text-[0.8125rem] font-bold leading-tight", CALL[idea.call], call.className)}
                style={call.style}
              >
                {show.calls[idea.call]}
              </span>
            </li>
          );
        })}
      </ul>
      <p
        className={cn(
          // Where there's room: on a narrow stage the yes and no calls say it.
          "mt-3 inline-flex items-center gap-2 self-end rounded-full bg-paper px-3 py-1 text-[0.8125rem] font-bold text-[#5a1fbf] @max-[22rem]:hidden",
          tag.className
        )}
        style={tag.style}
      >
        <span aria-hidden="true" className={cn(GRADIENT, "h-2.5 w-5 rounded-full")} />
        {show.decide}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------
// Step 3. A scan line sweeps up and down your systems, only the ones involved opened to us; a dashed
// line runs to your roadmap, where the fixes stack in, the approved build on top and the dropped idea
// last, kept with its reason
// ---------------------------------------------------------------------------------------------

// On a very narrow stage (under 15rem: a small phone with large text) your systems sit in two rows
// above the roadmap, with the dashed line running down between them.
function ScanToRoadmap({ show, play }: { show: Of<"scan">; play: Play }) {
  // The scan line fades in where its sweep starts, at the top.
  const scan = play("scan", 400, 400);
  const flow = play("flow", 500, 800);
  const head = play("fade", 400);
  return (
    <div className="grid h-full grid-cols-[minmax(0,1fr)_2.25rem_minmax(0,1.2fr)] content-center items-start @max-[15rem]:grid-cols-1">
      {/* A flex column, not space-y, so the column ends at the last card and the sweep does too. */}
      <div className="relative mt-[1.875rem] flex flex-col gap-2 @max-[15rem]:mt-0 @max-[15rem]:grid @max-[15rem]:grid-cols-2">
        {show.systems.map(({ name, involved }, i) => {
          const card = play("rise", i * 100);
          return (
            <div
              key={name}
              className={cn(
                "flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-[0.8125rem] font-semibold @max-[22rem]:px-2.5 @max-[15rem]:justify-center @max-[15rem]:px-2 @max-[15rem]:text-center @max-[15rem]:hyphens-auto @max-[15rem]:[overflow-wrap:anywhere]",
                involved ? cn(CARD, "text-[#150b3a]") : "border border-dashed border-[#cdb9fa] bg-white/50 text-[#5c5480]",
                card.className
              )}
              style={card.style}
            >
              <span className="min-w-0">{name}</span>
              {/* Opened to us: the systems the approved ideas touch. */}
              {involved && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5 shrink-0 text-[#5a1fbf] @max-[22rem]:hidden"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                >
                  <circle cx="5.5" cy="8" r="3" />
                  <path d="M8.5 8h6M12.5 8v2.5M14.5 8v2" />
                </svg>
              )}
            </div>
          );
        })}
        {/* The scan line: still, it rests halfway down, in the gap between the systems opened to us and the rest,
            so it never crosses out a name. */}
        <span
          aria-hidden="true"
          className={cn(
            GRADIENT,
            "absolute -inset-x-1 z-10 h-[3px] -translate-y-1/2 rounded-full shadow-[0_0_12px_2px_rgba(122,63,229,0.45)]",
            scan.className
          )}
          style={{ top: "50%", ...scan.style }}
        />
      </div>
      <div aria-hidden="true" className="flex h-full items-center @max-[15rem]:h-7 @max-[15rem]:justify-center">
        <svg viewBox="0 0 36 12" className="h-3 w-full overflow-visible @max-[15rem]:hidden">
          <line
            x1="2"
            y1="6"
            x2="28"
            y2="6"
            stroke="#7a3fe5"
            strokeWidth="1.6"
            strokeDasharray="4 4"
            strokeLinecap="round"
            className={flow.className}
            style={flow.style}
          />
          <path d="M28 2.5 33 6l-5 3.5z" fill="#7a3fe5" />
        </svg>
        <svg viewBox="0 0 12 28" className="hidden h-7 w-3 overflow-visible @max-[15rem]:block">
          <line
            x1="6"
            y1="1"
            x2="6"
            y2="21"
            stroke="#7a3fe5"
            strokeWidth="1.6"
            strokeDasharray="4 4"
            strokeLinecap="round"
            className={flow.className}
            style={flow.style}
          />
          <path d="M2.5 21 6 26l3.5-5z" fill="#7a3fe5" />
        </svg>
      </div>
      <div className="min-w-0">
        <p className={cn("text-[0.8125rem] font-bold leading-[1.375rem] text-[#5a1fbf]", head.className)} style={head.style}>
          {show.roadmapHead}
        </p>
        <ol className="mt-2 space-y-2">
          {show.items.map((item, i) => {
            const row = play("rise", 700 + i * 350);
            return (
              <li
                key={item.text}
                className={cn(
                  "rounded-md px-3 py-2 text-[0.8125rem] font-semibold leading-snug @max-[15rem]:py-1.5",
                  item.first
                    ? "border-2 border-[#5a1fbf] bg-[#f3eefe] text-[#5a1fbf]"
                    : item.dropped
                      ? "border border-dashed border-[#cdb9fa] bg-white/50 text-[#5c5480]"
                      : "border border-[#ddd7ea] bg-paper text-[#150b3a]",
                  row.className
                )}
                style={row.style}
              >
                {item.text}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------
// Step 4. Trigger, the automation and your system, joined by a path a dot travels along; then
// tested, approved by you, launched
// ---------------------------------------------------------------------------------------------

// On a narrow stage (under 20rem: a phone, or large text) the three cards stack, and the path
// runs down beside them. NARROW is the one width the classes below and the CSS module both use.
const NARROW_ROW = ["@max-[20rem]:row-start-1", "@max-[20rem]:row-start-2", "@max-[20rem]:row-start-3"] as const;

function AutomationRunning({ show, play }: { show: Of<"running">; play: Play }) {
  const path = play("fade", 500);
  const dot = play("travel", 1100, 1100);
  return (
    <div className="flex h-full flex-col justify-center">
      <div className="grid grid-cols-3 gap-x-2.5 @max-[20rem]:grid-cols-[1.25rem_minmax(0,1fr)] @max-[20rem]:grid-rows-3 @max-[20rem]:gap-y-2.5">
        {show.cards.map((c, i) => {
          const card = play("rise", i * 150);
          return (
            <div
              key={c.role}
              className={cn(
                "min-w-0 rounded-lg px-2.5 py-2.5 @max-[20rem]:col-start-2 @max-[15rem]:py-2 @max-[15rem]:hyphens-auto @max-[15rem]:[overflow-wrap:anywhere]",
                NARROW_ROW[i],
                c.key ? "border-2 border-[#5a1fbf] bg-[#f3eefe]" : "border border-[#ddd7ea] bg-paper",
                "shadow-[0_6px_16px_-10px_rgba(21,11,58,0.35)]",
                card.className
              )}
              style={card.style}
            >
              <p className={cn("text-[0.8125rem] font-bold leading-snug", c.key ? "text-[#5a1fbf]" : "text-[#5c5480]")}>{c.role}</p>
              <p className="mt-1 text-[0.875rem] font-semibold leading-snug text-[#150b3a]">{c.text}</p>
            </div>
          );
        })}
        {/* The path joins the middles of the cards: under them on a wide stage, down their left side on a
            narrow one. Each card's middle is a sixth of the way in, less a third of a gap. */}
        <div
          aria-hidden="true"
          className="relative col-span-3 mx-[calc(16.667%-0.2083rem)] mt-4 h-6 @max-[20rem]:col-span-1 @max-[20rem]:col-start-1 @max-[20rem]:row-span-3 @max-[20rem]:row-start-1 @max-[20rem]:mx-0 @max-[20rem]:mt-0 @max-[20rem]:h-auto"
        >
          <div className="absolute inset-0 @max-[20rem]:inset-y-[calc(16.667%-0.2083rem)]">
            <span
              className={cn(
                "absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-[#cdb9fa]",
                "@max-[20rem]:inset-x-auto @max-[20rem]:inset-y-0 @max-[20rem]:left-1/2 @max-[20rem]:h-auto @max-[20rem]:w-[2px] @max-[20rem]:-translate-x-1/2 @max-[20rem]:translate-y-0",
                path.className
              )}
              style={path.style}
            />
            {[0, 50, 100].map((at, i) => {
              const node = play("pop", 600 + i * 120);
              return (
                <span
                  key={at}
                  className={cn(
                    "absolute left-[var(--at)] top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 @max-[20rem]:left-1/2 @max-[20rem]:top-[var(--at)]",
                    i === 1 ? "border-[#5a1fbf] bg-[#f3eefe]" : "border-[#cdb9fa] bg-paper",
                    node.className
                  )}
                  style={{ "--at": `${at}%`, ...node.style } as CSSProperties}
                />
              );
            })}
            {/* The work moving through: still, it rests between the automation and your system. */}
            <span
              className={cn(
                GRADIENT,
                "absolute left-3/4 top-1/2 z-10 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_0_4px_rgba(90,31,191,0.18)] @max-[20rem]:left-1/2 @max-[20rem]:top-3/4",
                dot.className
              )}
              style={dot.style}
            />
          </div>
        </div>
      </div>
      <ul className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2 @max-[15rem]:mt-4">
        {show.checks.map((label, i) => {
          const check = play("pop", 1300 + i * 300);
          return (
            <li
              key={label}
              className={cn("inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-[#150b3a]", check.className)}
              style={check.style}
            >
              <Tick />
              {label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Tick() {
  return (
    <span aria-hidden="true" className={cn(GRADIENT, "flex h-[1.125rem] w-[1.125rem] items-center justify-center rounded-full")}>
      <svg
        viewBox="0 0 12 12"
        className="h-2.5 w-2.5"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2.5 6.2 5 8.5l4.5-5" />
      </svg>
    </span>
  );
}

// ---------------------------------------------------------------------------------------------
// Step 5. Baseline and actual bars grow; the gap between them is what you saved. Then a year of
// months: the first one is our fee, the rest are yours. An illustration, with no numbers
// ---------------------------------------------------------------------------------------------

function SavingsKept({ show, play }: { show: Of<"savings">; play: Play }) {
  const baseline = play("growY", 0);
  const actual = play("growY", 250);
  const labels = play("fade", 300);
  const saved = play("pulse", 1000, 1400);
  const after = play("fade", 2100);
  return (
    <div className="flex h-full flex-col @max-[20rem]:justify-center">
      {/* On a narrow stage the bars sit above the months. */}
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-4 @max-[20rem]:flex-none @max-[20rem]:grid-cols-1 @max-[20rem]:gap-3">
        <div className="flex min-h-0 flex-col @max-[20rem]:h-[8.5rem]">
          <div className="flex min-h-0 flex-1 items-end justify-center gap-3 border-b-2 border-[#ddd7ea] px-1">
            <div className="relative h-[92%] w-[40%]">
              <span className={cn("absolute inset-0 rounded-t-md bg-[#cdb9fa]", baseline.className)} style={baseline.style} />
            </div>
            <div className="relative h-[92%] w-[40%]">
              <span
                className={cn("absolute inset-x-0 bottom-0 h-[55%] rounded-t-md bg-[#b39ef0]", actual.className)}
                style={actual.style}
              />
              {/* The gap up to the baseline is what you saved. */}
              <span
                className={cn(
                  "absolute inset-x-0 top-0 flex h-[45%] items-center justify-center rounded-t-md border-2 border-dashed border-[#5a1fbf] bg-[#f3eefe] text-[0.8125rem] font-bold text-[#5a1fbf]",
                  saved.className
                )}
                style={saved.style}
              >
                {show.saved}
              </span>
            </div>
          </div>
          <div
            className={cn("mt-1.5 flex justify-center gap-3 text-[0.8125rem] font-bold text-[#150b3a]", labels.className)}
            style={labels.style}
          >
            <span className="w-[40%] text-center">{show.baseline}</span>
            <span className="w-[40%] text-center">{show.actual}</span>
          </div>
        </div>
        <div className="flex min-w-0 flex-col justify-center">
          <ol className="grid grid-cols-3 gap-1.5 @max-[20rem]:grid-cols-6">
            {Array.from({ length: 12 }, (_, i) => {
              const tile = play("pop", 1200 + i * 60);
              return (
                <li
                  key={i}
                  className={cn(
                    "flex h-8 items-center justify-center rounded-md text-[0.8125rem] font-bold @max-[20rem]:h-7",
                    i === 0 ? cn(GRADIENT, "text-white") : "border border-[#cdb9fa] bg-[#f3eefe] text-[#5a1fbf]",
                    tile.className
                  )}
                  style={tile.style}
                >
                  {i === 0 ? show.fee : show.you}
                </li>
              );
            })}
          </ol>
          <p className={cn("mt-2 text-[0.8125rem] font-semibold leading-snug text-[#150b3a]", after.className)} style={after.style}>
            {show.after}
          </p>
        </div>
      </div>
      <p className="mt-2 text-[0.8125rem] italic text-[#5c5480]">{show.note}</p>
    </div>
  );
}
