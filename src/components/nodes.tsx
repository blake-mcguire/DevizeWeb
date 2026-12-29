import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * The node look, from the Blueprint audit (Blake, 28 Dec 2026: "Reference this file"): things that are stuck or
 * running are boxes with a clear edge and a filled icon tile, joined in order by wires. The colors are in
 * src/app/colors.css. A stuck card has a broken edge and the rust accent, and a running one a whole edge and the
 * green, so the two never depend on color alone. The icons are the audit's own line icons.
 */
export type Tone = "brand" | "stuck" | "go";

const ICONS = {
  warn: "M12 4l9.5 16h-19zM12 10v4M12 17h.01",
  check: "M5 12.5l4.5 4.5L19 7",
  search: "M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0zM15.5 15.5L21 21",
  build: "M3 21h18M5 21V8l7-4 7 4v13M10 21v-6h4v6",
  loop: "M4 11a8 8 0 0 1 14.5-4L20 9M20 4v5h-5M20 13a8 8 0 0 1-14.5 4L4 15M4 20v-5h5",
} as const;

const TILE: Record<Tone, string> = {
  brand: "bg-dz-mark text-white",
  stuck: "bg-dz-stuck text-dz-on-stuck",
  go: "bg-dz-go text-dz-on-go",
};

/** A card's edge, in the same three meanings. */
export const EDGE: Record<Tone, string> = {
  brand: "border-2 border-dz-wire",
  stuck: "border-2 border-dashed border-dz-stuck",
  go: "border-2 border-dz-go-edge",
};

/** The same card on a dark section. */
const DARK: Record<Tone, string> = {
  brand: "border-2 border-dz-field-line bg-dz-node",
  stuck: "border-2 border-dashed border-dz-stuck-field-edge bg-dz-stuck-field [--color-brand:var(--c-stuck-num)]",
  go: "border-2 border-dz-go-field bg-dz-node",
};

export function Tile({ icon, tone = "brand", className }: { icon: keyof typeof ICONS; tone?: Tone; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-[10px]", TILE[tone], className)}>
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={ICONS[icon]} />
      </svg>
    </span>
  );
}

/**
 * The wire from one card to the next: across the gap where the cards sit side by side, down it where they stack.
 * `at` is the width they go side by side from. It fills a gap of 2.5rem, so keep it in step with gap-10.
 */
export function Wire({ at, tone = "brand" }: { at: "md" | "lg"; tone?: Tone }) {
  const color = tone === "stuck" ? "text-dz-stuck" : tone === "go" ? "text-dz-go-edge" : "text-dz-wire";
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 40 14"
        fill="none"
        className={cn("absolute left-full top-1/2 hidden h-3.5 w-10 -translate-y-1/2", at === "md" ? "md:block" : "lg:block", color)}
      >
        <path d="M2 7h27" stroke="currentColor" strokeWidth="3" />
        <path d="M28 1l10 6-10 6z" fill="currentColor" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 14 40"
        fill="none"
        className={cn("absolute left-1/2 top-full h-10 w-3.5 -translate-x-1/2", at === "md" ? "md:hidden" : "lg:hidden", color)}
      >
        <path d="M7 2v27" stroke="currentColor" strokeWidth="3" />
        <path d="M1 28l6 10 6-10z" fill="currentColor" />
      </svg>
    </>
  );
}

const STEP_ICONS = ["search", "build", "loop"] as const;

/** The three parts of the work as nodes, wired in order. The last one is what keeps running, so it takes the go tone. */
export function NodeSteps({ parts, className }: { parts: readonly { title: string; body: string }[]; className?: string }) {
  return (
    <ol className={cn("grid grid-cols-1 gap-10 md:grid-cols-3", className)}>
      {parts.map((part, i) => {
        const last = i === parts.length - 1;
        return (
          <li key={part.title} className={cn("relative min-w-0 rounded-[14px] bg-paper p-6 shadow-[0_10px_26px_rgb(var(--c-shade)/0.09)]", EDGE[last ? "go" : "brand"])}>
            <div className="flex items-center justify-between">
              <Tile icon={STEP_ICONS[i] ?? "check"} tone={last ? "go" : "brand"} />
              <span className={cn("font-[family-name:var(--font-display)] text-[1.25rem]", last ? "text-[var(--color-success)]" : "text-[var(--color-ink-soft)]")}>{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="mt-5 text-[1.5rem] font-extrabold leading-snug tracking-[-0.025em] text-[var(--color-ink)]">{part.title}</h3>
            <p className="mt-3 leading-relaxed text-[var(--color-ink-soft)]">{part.body}</p>
            {!last && <Wire at="md" />}
          </li>
        );
      })}
    </ol>
  );
}

/**
 * Big numbers as nodes, each with its share drawn as squares: 100 squares, so 37% is 37 of them filled. For numbers
 * that are a share of a whole, on a dark section. `of100` must be the number the count prints.
 */
export function NumberNodes({ items, className }: { items: { count: string; of100: number; label: ReactNode; tone: Tone }[]; className?: string }) {
  return (
    <dl className={cn("grid grid-cols-1 gap-6 md:grid-cols-3", className)}>
      {items.map((item) => {
        const stuck = item.tone === "stuck";
        return (
          <div key={item.count} className={cn("flex min-w-0 flex-col rounded-[14px] p-6 md:p-5 lg:p-7", DARK[item.tone])}>
            <dt className="order-2 mt-5 font-bold leading-snug text-white">{item.label}</dt>
            <dd className="order-1">
              <span className={cn("block font-[family-name:var(--font-display)] text-[3.25rem] leading-[1.05] md:text-[clamp(2.5rem,4.9vw,3.75rem)]", stuck ? "text-dz-stuck-num" : "text-white")}>{item.count}</span>
              <span aria-hidden="true" className="mt-5 grid grid-cols-[repeat(20,minmax(0,1fr))] gap-[3px] lg:gap-1">
                {Array.from({ length: 100 }, (_, i) => (
                  <span key={i} className={cn("aspect-square rounded-[2px] lg:rounded-[3px]", i < item.of100 ? (stuck ? "bg-dz-stuck-lit" : "bg-dz-go-field") : "bg-white/12")} />
                ))}
              </span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
