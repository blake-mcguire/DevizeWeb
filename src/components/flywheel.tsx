import { cn } from "@/lib/cn";
import { HOW_WE_DO_IT } from "@/lib/offer-copy";

/**
 * The flywheel: the stages in HOW_WE_DO_IT clockwise around a ring (five since 30 Nov 2026), each one's point fitting
 * into the next one's notch, because each feeds the next. Drawn for Devize. The words
 * are in the SVG and the image's label, and every page that shows the ring also prints
 * the stages as real text beside it.
 *
 * `turn` (degrees, clockwise) redraws the ring turned, rather than rotating the drawing, so every
 * label stays upright wherever it ends up: a label flips direction only as it passes 3 or 9
 * o'clock, where it runs vertically (Blake, 30 Nov 2026: the home page's "How we do it" turns the
 * wheel as the steps scroll by). `active` lights one stage and dims the rest; `pointer` draws the
 * marker at the top that the active stage turns to. `active` can fall between two stages (2.4):
 * each stage is lit by how close it is, so the light moves smoothly with the turn.
 */

const CX = 260;
const CY = 260;
const OUTER = 236;
const INNER = 148;
const MID = (OUTER + INNER) / 2;
const TIP = 11;
const GAP = 2.5;
/** Half the height of the capitals, so the labels sit in the middle of the band. */
const CAP = 9.5;

function at(radius: number, deg: number) {
  const r = (deg * Math.PI) / 180;
  return `${(CX + radius * Math.cos(r)).toFixed(2)} ${(CY + radius * Math.sin(r)).toFixed(2)}`;
}

/** Light to dark around the ring, one stop per segment edge. */
const SHADES = ["#4F5CA6", "#455097", "#3C458A", "#333A7C", "#282D6A", "#1D1F50", "#13133F"];

/** One segment per stage, the first centred at the top (before `turn`), clockwise. */
function segments(count: number, turn: number) {
  const span = 360 / count;
  const shade = (k: number) => SHADES[Math.min(SHADES.length - 1, Math.round((k * (SHADES.length - 1)) / count))];
  return Array.from({ length: count }, (_, i) => {
    const from = -90 - span / 2 + i * span + turn;
    const to = from + span;
    const mid = ((((from + to) / 2) % 360) + 360) % 360;
    // Labels on the top half read clockwise; the rest read the other way, so none is upside down.
    const top = mid > 180 || mid === 0;
    const start = from - TIP / 2 + GAP / 2;
    const notch = from + TIP / 2 + GAP / 2;
    const end = to - TIP / 2 - GAP / 2;
    const tip = to + TIP / 2 - GAP / 2;
    const d = [
      `M ${at(OUTER, start)}`,
      `A ${OUTER} ${OUTER} 0 0 1 ${at(OUTER, end)}`,
      `L ${at(MID, tip)}`,
      `L ${at(INNER, end)}`,
      `A ${INNER} ${INNER} 0 0 0 ${at(INNER, start)}`,
      `L ${at(MID, notch)}`,
      "Z",
    ].join(" ");
    const label = top
      ? `M ${at(MID - CAP, from)} A ${MID - CAP} ${MID - CAP} 0 0 1 ${at(MID - CAP, to)}`
      : `M ${at(MID + CAP, to)} A ${MID + CAP} ${MID + CAP} 0 0 0 ${at(MID + CAP, from)}`;
    return { d, label, id: `flywheel-${i}`, c0: shade(i), c1: shade(i + 1) };
  });
}

export function Flywheel({ className, turn = 0, active, pointer = false }: { className?: string; turn?: number; active?: number; pointer?: boolean }) {
  const stages = HOW_WE_DO_IT.map((s) => s.title);
  const segs = segments(stages.length, turn);
  return (
    <figure className={cn("mx-auto w-full max-w-[34rem]", className)}>
      <svg
        viewBox="0 0 520 520"
        role="img"
        aria-label={`A ring of ${stages.length} stages, turning clockwise, each feeding the next: ${stages.join(", ")}. In the middle: scale without headcount.`}
        className="block h-auto w-full overflow-visible"
        style={{ fontFamily: "var(--font-inter), ui-sans-serif, sans-serif" }}
      >
        <defs>
          {segs.map((s) => (
            <linearGradient key={s.id} id={`${s.id}-fill`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={s.c0} />
              <stop offset="1" stopColor={s.c1} />
            </linearGradient>
          ))}
          {segs.map((s) => (
            <path key={s.id} id={s.id} d={s.label} />
          ))}
        </defs>

        <circle cx={CX} cy={CY} r={254} fill="none" stroke="var(--color-brand)" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="2 9" strokeLinecap="round" />
        <circle cx={CX} cy={CY} r={INNER - 16} fill="none" stroke="var(--color-brand)" strokeOpacity="0.18" strokeWidth="1.5" />

        {segs.map((s, i) => (
          <g key={s.id} style={{ opacity: active === undefined ? 1 : 0.32 + 0.68 * Math.max(0, 1 - Math.abs(active - i)) }}>
            <path d={s.d} fill={`url(#${s.id}-fill)`} />
            <text fill="#fff" fontSize={segs.length > 3 ? 21 : 26} fontWeight="800" letterSpacing="2.4" textAnchor="middle">
              <textPath href={`#${s.id}`} startOffset="50%">
                {stages[i].toUpperCase()}
              </textPath>
            </text>
          </g>
        ))}

        {/* The marker the active stage turns to, just outside the ring at the top. */}
        {pointer && <path d={`M ${CX - 13} 0 L ${CX + 13} 0 L ${CX} 18 Z`} fill="var(--color-brand)" />}

        <text textAnchor="middle" fill="var(--color-ink)" fontSize="42" fontWeight="800" letterSpacing="-1.5">
          {/* Blake's tagline, cut down. */}
          <tspan x={CX} y={CY - 24}>Scale</tspan>
          <tspan x={CX} y={CY + 22}>without</tspan>
          <tspan x={CX} y={CY + 68}>headcount</tspan>
        </text>
      </svg>
    </figure>
  );
}
