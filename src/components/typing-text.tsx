"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const TYPE_MS = 75;
const DELETE_MS = 35;
const HOLD_MS = 2400;
const GAP_MS = 350;

/**
 * A headline line that types itself out with a blinking cursor, then deletes and types the
 * next phrase (Blake asked for a typing headline, 16 Dec 2026).
 *
 * The page loads with the first phrase already written, so search engines, screen readers and
 * anyone who asked for reduced motion get it whole and still. With one phrase it stays put
 * and only the cursor blinks; with two or more it cycles. Every phrase is also laid out,
 * invisibly, in the same grid cell, so the line keeps the height of the longest phrase and
 * nothing under the headline jumps while it types.
 *
 * Each word starts on the line it ends on (Blake, 28 Dec 2026: typed text "shouldnt ever have to
 * flow onto the next line it should just start on the new line if its too long"). So the letters
 * still to come are laid out too, invisibly, right after the typed ones: the line breaks are those
 * of the whole phrase from its first letter. The cursor between the two takes up no room.
 */
export function TypingText({ phrases, className }: { phrases: readonly string[]; className?: string }) {
  const [{ index, count }, setTyped] = useState({ index: 0, count: phrases[0]?.length ?? 0 });

  useEffect(() => {
    if (phrases.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let index = 0;
    let count = phrases[0].length;
    let deleting = true;
    let timer = 0;

    const step = () => {
      if (deleting) {
        if (count > 0) {
          count -= 1;
          setTyped({ index, count });
          timer = window.setTimeout(step, DELETE_MS);
          return;
        }
        deleting = false;
        index = (index + 1) % phrases.length;
        setTyped({ index, count });
        timer = window.setTimeout(step, GAP_MS);
        return;
      }
      if (count < phrases[index].length) {
        count += 1;
        setTyped({ index, count });
        timer = window.setTimeout(step, TYPE_MS);
        return;
      }
      deleting = true;
      timer = window.setTimeout(step, HOLD_MS);
    };

    timer = window.setTimeout(step, HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [phrases]);

  const phrase = phrases[index] ?? "";

  // The words on screen are drawn from data-text by CSS (.typing-text in globals.css), so the
  // headline's own text is just the first phrase: search engines and screen readers don't get
  // every phrase run together, or a half-typed one.
  return (
    <span className={cn("grid justify-items-start", className)}>
      <span className="sr-only">{phrases[0]}</span>
      {phrases.map((p) => (
        <span key={p} aria-hidden="true" data-text={p} className="typing-text invisible col-start-1 row-start-1" />
      ))}
      {/* No spaces between these three: a gap here would let a word break in the middle. */}
      <span aria-hidden="true" className="typing-live col-start-1 row-start-1">
        <span data-text={phrase.slice(0, count)} className="typing-text" />
        <span className="typing-caret" />
        <span data-text={phrase.slice(count)} className="typing-text invisible" />
      </span>
    </span>
  );
}
