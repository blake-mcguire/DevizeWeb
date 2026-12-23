import Logo from "@/components/logo";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * The kept covers: the reports the AI Profit Sprint hands over even when there's nothing to bill for,
 * as a stack of papers in the guarantee band (guarantee-card.tsx).
 *
 * Pictures of what the Sprint hands over, so the page shows the reports instead of only listing them
 * (design plan, 16 Dec 2026, asset map item 4; Blake: "Yes, start building"). The pages are ours, in
 * Devize's colours and the logo's branch style, built in plain HTML, not screenshots, so they stay
 * sharp and light. They carry no business, name or number.
 *
 * The moving report pages planned for "What you get" (asset map item 1) gave way, before they were
 * ever committed, to the Sprint roadmap (sprint-roadmap.tsx), on 16 Dec 2026.
 */

// ---------------------------------------------------------------------------
// Covers: the reports you keep even when there's nothing to bill for (the guarantee band)
// ---------------------------------------------------------------------------

function Cover({ name, front, className }: { name: string; front: boolean; className?: string }) {
  return (
    <div
      className={cn(
        "on-light col-start-1 row-start-1 flex aspect-[4/5] w-[13rem] flex-col rounded-lg border border-[rgba(21,11,58,0.08)] bg-paper p-4 text-[#150b3a] shadow-[0_24px_44px_-20px_rgba(0,0,0,0.65)] print:shadow-none",
        className
      )}
    >
      {/* The name sits at the top, so it still shows on the covers further back in the stack. */}
      <p className="text-[1rem] font-extrabold leading-tight tracking-[-0.02em]">{name}</p>
      <p className="mt-0.5 text-[0.8125rem] leading-snug text-[#5c5480]">Prepared for: Your business</p>
      <span className="mt-3 block h-1 w-8 rounded-full bg-gradient-to-r from-[#330099] to-[#7a3fe5]" />
      {/* Faint lines for the text of the page: a cover, not a blank card. */}
      <span className="mt-4 block space-y-2">
        {["w-full", "w-11/12", "w-4/5", "w-full", "w-2/3"].map((w, i) => (
          <span key={i} className={cn("block h-1.5 rounded-full bg-[#efeaf9]", w)} />
        ))}
      </span>
      {/* Only the front cover shows its mark: on the ones behind, it would peek out as a stray sliver. */}
      <div className={cn("mt-auto", !front && "invisible")}>
        <Logo markOnly className="h-8 w-auto" title="Devize" />
      </div>
    </div>
  );
}

/** The three reports the guarantee says you keep, in the order NOTHING_TO_FIX.body names them. */
export const KEPT_REPORTS = ["Hidden Hours Report", "AI Scorecard", "AI Roadmap"] as const;

// Each cover sits a step lower and to the right of the one behind it, like papers stacked on a desk,
// so every name stays readable. Margins, not transforms, so the stack takes up its real space.
const STACK = ["-rotate-2", "ml-6 mt-14 rotate-1", "ml-12 mt-28 rotate-2"] as const;

export function KeptCovers({ caption, className }: { caption: string; className?: string }) {
  return (
    <figure className={cn("min-w-0", className)}>
      <div className="flex justify-center" aria-hidden="true">
        <div className="grid">
          {KEPT_REPORTS.map((name, i) => (
            <Cover key={name} name={name} front={i === KEPT_REPORTS.length - 1} className={STACK[i]} />
          ))}
        </div>
      </div>
      <figcaption className="mt-7 text-center text-[0.9375rem] font-bold leading-snug text-white">
        {caption}
      </figcaption>
    </figure>
  );
}

// ---------------------------------------------------------------------------
// The shelf: every report the Sprint makes, as a little page beside the "What you get" gains
// ---------------------------------------------------------------------------

/*
 * 17 Dec 2026 (Blake: "fake little repoort icons that are representative of what is to be produced ... Similar
 * icons to how it was done on the keep the savings garauntee section"). Each is a small page in the covers' style
 * (white paper, the brand bar, no business, name or number) with a drawing of what is inside it.
 */

const INK = "#5a1fbf";
const LILAC = "#cdb9fa";
const FAINT = "#e6def8";

/** What each little page shows, on a 28 x 30 grid. */
const GLYPHS: Record<string, ReactNode> = {
  // The business as pieces joined up: systems, people, vendors.
  map: (
    <>
      <path d="M7 8 20 6M7 8l7 10M20 6l-6 12M14 18l8 6M14 18 7 25" stroke={LILAC} strokeWidth={1.4} />
      {[[7, 8], [20, 6], [14, 18], [22, 24], [7, 25]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 2 ? 3.2 : 2.4} fill={i === 2 ? INK : "#fff"} stroke={INK} strokeWidth={1.3} />
      ))}
    </>
  ),
  // Rows of costs, one marked as a leak.
  leaks: (
    <>
      {[4, 10, 16, 22, 28].map((y) => (
        <rect key={y} x={1} y={y - 1} width={y === 16 ? 18 : 24} height={2} rx={1} fill={y === 16 ? INK : FAINT} />
      ))}
      <path d="M23 13.5c1.6 2.2 2.4 3.4 2.4 4.4a2.4 2.4 0 0 1-4.8 0c0-1 .8-2.2 2.4-4.4Z" fill={INK} />
    </>
  ),
  // Ideas in order, the best on top.
  ranked: (
    <>
      {[
        [5, 22, INK],
        [14, 16, "#8e5fea"],
        [23, 10, LILAC],
      ].map(([y, w, c], i) => (
        <g key={i}>
          <circle cx={3} cy={Number(y)} r={2} fill={String(c)} />
          <rect x={7} y={Number(y) - 2} width={Number(w)} height={4} rx={2} fill={String(c)} />
        </g>
      ))}
    </>
  ),
  // What to fix next, in order: a road with stops.
  roadmap: (
    <>
      <path d="M3 27c6 0 6-8 12-8s5-9 11-11" fill="none" stroke={LILAC} strokeWidth={1.6} strokeDasharray="2.5 2" />
      {[[3, 27], [15, 19], [25, 8]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.6} fill={i === 2 ? INK : "#fff"} stroke={INK} strokeWidth={1.3} />
      ))}
    </>
  ),
  // Hours given back: a clock.
  hours: (
    <>
      <circle cx={14} cy={15} r={10.5} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <path d="M14 5.3a9.7 9.7 0 0 1 9.7 9.7H14Z" fill={LILAC} opacity={0.6} />
      <path d="M14 15V8.5M14 15l4.5 3" stroke={INK} strokeWidth={1.8} strokeLinecap="round" />
    </>
  ),
  // A score for each part of the business.
  score: (
    <>
      {[
        [3, 14],
        [10, 22],
        [17, 9],
        [24, 17],
      ].map(([x, h], i) => (
        <rect key={i} x={x - 2.5} y={27 - h} width={5} height={h} rx={1.2} fill={i === 1 ? INK : LILAC} />
      ))}
      <rect x={0} y={27.5} width={28} height={1.2} fill={FAINT} />
    </>
  ),
  // The plan for the build, with a place to say yes.
  proposal: (
    <>
      {[4, 9, 14].map((y) => (
        <rect key={y} x={1} y={y - 1} width={y === 14 ? 16 : 24} height={2} rx={1} fill={FAINT} />
      ))}
      <rect x={1.5} y={20} width={7} height={7} rx={1.5} fill="#fff" stroke={INK} strokeWidth={1.3} />
      <path d="M3.3 23.6l1.6 1.6 3-3.4" fill="none" stroke={INK} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 26c2-3 3.5 1 5.5-1.5S21 22 24.5 25" fill="none" stroke={INK} strokeWidth={1.2} strokeLinecap="round" />
    </>
  ),
  // Each saving, checked off line by line.
  proof: (
    <>
      {[5, 13, 21].map((y) => (
        <g key={y}>
          <path d={`M1.5 ${y}l2 2 3.5-4`} fill="none" stroke={INK} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
          <rect x={10} y={y - 0.5} width={16} height={2} rx={1} fill={FAINT} />
        </g>
      ))}
      <rect x={10} y={27} width={16} height={2.2} rx={1.1} fill={INK} />
    </>
  ),
};

function MiniReport({ icon }: { icon: string }) {
  return (
    <span
      aria-hidden="true"
      className="on-light flex h-[2.875rem] w-[2.5rem] shrink-0 flex-col rounded-[6px] border border-[rgba(21,11,58,0.1)] bg-paper px-[6px] pt-[6px] shadow-[0_10px_18px_-12px_rgba(21,11,58,0.55)] print:shadow-none"
    >
      <span className="block h-[3px] w-4 rounded-full bg-gradient-to-r from-[#330099] to-[#7a3fe5]" />
      <svg viewBox="0 0 28 30" className="mt-1 h-auto w-full overflow-visible">
        {GLYPHS[icon]}
      </svg>
    </span>
  );
}

/** The reports the Sprint makes, two to a row, each a little page and its name. */
export function ReportShelf({ head, reports, className }: { head: string; reports: readonly { name: string; icon: string }[]; className?: string }) {
  return (
    <div className={cn("print-keep min-w-0", className)}>
      <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--color-brand)]">{head}</h3>
      <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2.5">
        {reports.map((r) => (
          <li key={r.name} className="flex min-w-0 items-center gap-3">
            <MiniReport icon={r.icon} />
            <span className="min-w-0 text-[0.8125rem] font-bold leading-tight text-[var(--color-ink)]">{r.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
