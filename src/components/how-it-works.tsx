"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Flywheel } from "@/components/flywheel";

type Stage = { title: string; sub: string; body: string };

/** The scroll each step gets while the section is pinned, about a third of a screen. */
const SCROLL_PER_STEP_VH = 28;
/** Where the pinned panel sits: just under the sticky site header (81px). */
const PIN_TOP_PX = 88;
/** How far the drawn position closes on the scroll position each frame: a little glide, no lag. */
const EASE = 0.16;

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/**
 * The home page's "How we do it" (Blake, 30 Nov 2026: "another sticky scroll where the steps
 * come into view and the wheel rotates to represent the step", and "by quick I just meant fluid").
 *
 * On a wide screen the section pins under the header while you scroll a short way past it, and
 * everything follows the scroll continuously, with a slight glide: the wheel turns so the current
 * step comes round to the marker at the top, each step's title brightens as you reach it along a
 * progress line, and its sentence crossfades into one fixed box under the list. Nothing changes
 * height while it's pinned, so nothing jumps. On a phone it's the plain list beside a still
 * wheel; with reduced motion asked for, it moves straight to the scroll position with no glide.
 */
export function HowItWorks({ stages, heading, links }: { stages: Stage[]; heading: ReactNode; links: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  /** Drawn position through the steps, 0 to stages.length - 1, or null when the effect is off. */
  const [pos, setPos] = useState<number | null>(null);
  const n = stages.length;

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let shown: number | null = null;
    let frame = 0;

    const read = () => {
      const el = wrap.current;
      if (!el) return 0;
      const box = el.getBoundingClientRect();
      const travel = box.height - (window.innerHeight - PIN_TOP_PX);
      return travel > 0 ? clamp01((PIN_TOP_PX - box.top) / travel) * (n - 1) : 0;
    };
    const tick = () => {
      frame = 0;
      if (!wide.matches) {
        shown = null;
        setPos(null);
        return;
      }
      const target = read();
      // First frame, reduced motion, or close enough: land on it. Otherwise glide a step closer.
      shown = shown === null || still.matches || Math.abs(target - shown) < 0.002 ? target : shown + (target - shown) * EASE;
      setPos(shown);
      if (shown !== target) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    wide.addEventListener("change", wake);
    still.addEventListener("change", wake);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      wide.removeEventListener("change", wake);
      still.removeEventListener("change", wake);
    };
  }, [n]);

  return (
    // The extra height is the scroll the pinned panel stays for; none on a phone.
    <div ref={wrap} style={{ ["--how-travel" as string]: `${(n - 1) * SCROLL_PER_STEP_VH}vh` }} className="lg:h-[calc(100vh-5.5rem+var(--how-travel))]">
      <div className="lg:sticky lg:top-[5.5rem] lg:flex lg:h-[calc(100vh-5.5rem)] lg:items-center">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
          <Flywheel
            className="order-2 min-w-0 lg:order-1 lg:max-w-[min(34rem,calc(100vh-12rem))]"
            turn={pos === null ? 0 : -(360 / n) * pos}
            active={pos ?? undefined}
            pointer={pos !== null}
          />
          <div className="order-1 min-w-0 lg:order-2">
            {heading}

            {pos === null ? (
              // Phones (and the first paint): every step with its sentence.
              <ol className="mt-9 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                {stages.map((stage, i) => (
                  <li key={stage.title} className="py-5">
                    <h3 className="text-[1.25rem] font-extrabold tracking-[-0.025em] text-[var(--color-ink)]">
                      {i + 1}. {stage.title}{" "}
                      <span className="ml-1 text-[0.9375rem] font-bold tracking-[-0.01em] text-[var(--color-ink-soft)]">{stage.sub}</span>
                    </h3>
                    <p className="mt-1.5 leading-relaxed text-[var(--color-ink-soft)]">{stage.body}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <>
                {/* The steps, always in place, along a line that fills as you scroll. The current one
                    grows and takes the brand color (Blake, 30 Nov 2026), by a scale that moves nothing else. */}
                <ol className="relative mt-7 pl-6">
                  <span aria-hidden="true" className="absolute bottom-3 left-[3px] top-3 w-0.5 rounded-full bg-[var(--color-border)]" />
                  <span
                    aria-hidden="true"
                    className="absolute left-[3px] top-3 w-0.5 rounded-full bg-[var(--color-brand)]"
                    style={{ height: `calc((100% - 1.5rem) * ${pos / (n - 1)})` }}
                  />
                  {stages.map((stage, i) => {
                    const k = clamp01(1 - Math.abs(pos - i));
                    return (
                      <li key={stage.title} aria-current={Math.round(pos) === i ? "step" : undefined} className="relative py-2.5 lg:[@media(max-height:860px)]:py-1.5" style={{ opacity: 0.35 + 0.65 * k }}>
                        <span
                          aria-hidden="true"
                          className="absolute -left-6 top-1/2 h-2 w-2 rounded-full bg-[var(--color-brand)]"
                          style={{ transform: `translateY(-50%) scale(${0.6 + 0.8 * k})` }}
                        />
                        {/* w-fit: the scale grows the words, not a box as wide as the column, which
                            would push past the page's right edge and let it scroll sideways. */}
                        <h3
                          className="w-fit max-w-full origin-left text-[1.25rem] font-extrabold tracking-[-0.025em]"
                          style={{
                            transform: `scale(${1 + 0.3 * k})`,
                            color: `color-mix(in srgb, var(--color-brand) ${Math.round(k * 100)}%, var(--color-ink))`,
                          }}
                        >
                          {i + 1}. {stage.title}{" "}
                          <span className="ml-1 text-[0.9375rem] font-bold tracking-[-0.01em] text-[var(--color-ink-soft)]">{stage.sub}</span>
                        </h3>
                      </li>
                    );
                  })}
                </ol>
                {/* One box for the sentences, sized to the longest, so swapping them moves nothing. Each stays
                    fully shown for most of its step and crossfades only near the halfway point. */}
                <div className="mt-5 grid border-t border-[var(--color-border)] pt-5 [grid-template-areas:'stack']">
                  {stages.map((stage, i) => (
                    <p
                      key={stage.title}
                      aria-hidden={Math.round(pos) !== i}
                      className="text-[1.375rem] leading-[1.5] text-[var(--color-ink)] [grid-area:stack] lg:[@media(max-height:860px)]:text-[1.25rem]"
                      style={{ opacity: clamp01((0.55 - Math.abs(pos - i)) / 0.15), transform: `translateY(${(i - pos) * 14}px)` }}
                    >
                      {stage.body}
                    </p>
                  ))}
                </div>
              </>
            )}

            {links}
          </div>
        </div>
      </div>
    </div>
  );
}
