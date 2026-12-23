"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { WHAT_YOU_GET_PICTURES as P } from "@/lib/offer-copy";

/**
 * The books after the fix, beside the "What you get" gains (Blake, 17 Dec 2026: "PNL's with line items scratched
 * out and cumulative savings total"). A small stack of monthly profit and loss pages in the report covers' style:
 * on the front page the costs the one fix cuts are struck out in pen, and under it the savings add up month by month, the
 * first month our fee and every month after it the owner's, as the fee works. Blank bars stand in for the amounts:
 * it's a picture, not a forecast, and says so.
 *
 * When it scrolls into view the pen strikes the lines one by one and the savings fill in after them, once. It is
 * drawn finished in the HTML, for search, print, no script and reduced motion; the script only unsets it while it
 * is still below the window, so nobody sees it jump.
 */

const STILL = "(prefers-reduced-motion: reduce)";
/**
 * It plays once its top has come 60% of the way up the window: by how far it has come in, not by how much of it
 * shows, since on a short or zoomed-in window 60% of it never fits at once (review, 17 Dec 2026).
 */
const PLAY_LINE = "0px 0px -40% 0px";
/** The widths of the blank amounts, one per row, so the column looks like real figures of different sizes. */
const AMOUNT = ["3.4rem", "2.2rem", "2.9rem", "2.5rem", "2rem"];
const STRIKE_MS = 420;
const GAP_MS = 380;
const MONTHS = 3;
/** How far each month behind sits from the next, in rem: enough to read its month above the one in front. */
const STEP_Y = 1;
const STEP_X = 0.625;

export function ScratchedBooks({ className }: { className?: string }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia(STILL).matches || typeof IntersectionObserver === "undefined") return;
    // Already in sight (a reload part way down the page): leave it drawn.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.state = "armed";
    const watch = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        el.dataset.state = "play";
        watch.disconnect();
      },
      { rootMargin: PLAY_LINE, threshold: 0 }
    );
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  // The order each crossed-out row is struck in, so the pen goes down the page.
  const order = P.rows.map((r, i) => (r.cut ? P.rows.slice(0, i).filter((x) => x.cut).length : -1));
  const fillFrom = 250 + P.rows.filter((r) => r.cut).length * GAP_MS + 200;

  return (
    <figure ref={root} className={cn("print-keep group/books min-w-0", className)}>
      <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--color-brand)]">{P.booksHead}</h3>
      <p className="sr-only">{P.said}</p>

      <div aria-hidden="true" className="mt-4 grid forced-color-adjust-none">
        {/* The months before, behind the front page, each showing only its top edge and month. */}
        {P.book.behind.map((m, i) => (
          <div
            key={m}
            className="on-light col-start-1 row-start-1 rounded-lg border border-[rgba(15,13,51,0.1)] bg-paper px-4 pt-[2px] shadow-[0_14px_28px_-22px_rgba(15,13,51,0.6)] print:shadow-none"
            style={{
              marginTop: `${i * STEP_Y}rem`,
              marginBottom: `${(P.book.behind.length - i) * STEP_Y}rem`,
              marginLeft: `${i * STEP_X}rem`,
              marginRight: `${(P.book.behind.length - i) * STEP_X}rem`,
            }}
          >
            <p className="text-right text-[0.6875rem] font-semibold leading-none text-[#5B5752]">{m}</p>
          </div>
        ))}

        <div
          className="on-light col-start-1 row-start-1 rounded-lg border border-[rgba(15,13,51,0.1)] bg-paper px-4 pb-4 pt-3 text-[#1E1B17] shadow-[0_24px_44px_-26px_rgba(15,13,51,0.6)] print:shadow-none"
          style={{ marginTop: `${P.book.behind.length * STEP_Y}rem`, marginLeft: `${P.book.behind.length * STEP_X}rem` }}
        >
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-[0.8125rem] font-extrabold tracking-[-0.01em]">{P.book.title}</p>
            <p className="text-[0.6875rem] font-semibold text-[#5B5752]">{P.book.month}</p>
          </div>
          <span className="mt-1.5 block h-[3px] w-7 rounded-full bg-gradient-to-r from-[#191A49] to-[#262A67]" />

          <ul className="mt-2.5 divide-y divide-[#F2EEE7]">
            {P.rows.map((r, i) => {
              const delay = r.cut ? 250 + order[i] * GAP_MS : 0;
              return (
                <li key={r.label} className="relative flex items-center justify-between gap-3 py-1 text-[0.75rem] leading-tight">
                  <span className={r.cut ? "text-[#5B5752]" : "text-[#47433E]"}>{r.label}</span>
                  <span className="block h-[7px] shrink-0 rounded-full bg-[#CBDAF5]" style={{ width: AMOUNT[i] }} />
                  {r.cut && (
                    // The pen line, a little off level, through the cost and the middle of its amount (it climbs as it goes right).
                    <span
                      className="absolute inset-x-[-3px] top-[calc(50%+1.5px)] block h-[2px] origin-left -translate-y-1/2 -rotate-[0.5deg] rounded-full bg-[#2E65C0] transition-transform ease-out group-data-[state=armed]/books:scale-x-0 group-data-[state=armed]/books:transition-none print:scale-x-100!"
                      style={{ transitionDuration: `${STRIKE_MS}ms`, transitionDelay: `${delay}ms` } as CSSProperties}
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-2.5 border-t border-[#DAD5CD] pt-2">
            <p className="text-[0.75rem] font-extrabold">{P.total.label}</p>
            {/* One block a month, all the same size: the fix cuts a cost paid again and again. */}
            <div className="mt-2 flex h-3 gap-1">
              {Array.from({ length: MONTHS }, (_, m) => (
                <span key={m} className="relative flex-1 overflow-hidden rounded-[3px] bg-[#F3EFE7]">
                  <span
                    className={cn(
                      "absolute inset-0 block origin-left transition-transform ease-out group-data-[state=armed]/books:scale-x-0 group-data-[state=armed]/books:transition-none print:scale-x-100!",
                      m === 0 ? "bg-gradient-to-r from-[#191A49] to-[#262A67]" : "bg-[#206C58]"
                    )}
                    style={{ transitionDuration: "520ms", transitionDelay: `${fillFrom + m * 420}ms` }}
                  />
                </span>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[0.6875rem] font-semibold text-[#47433E]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-[2px] bg-gradient-to-r from-[#191A49] to-[#262A67]" />
                {P.total.fee}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-[2px] bg-[#206C58]" />
                {P.total.yours}
              </span>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="mt-2 text-[0.75rem] text-[var(--color-ink-soft)]">{P.note}</figcaption>
    </figure>
  );
}
