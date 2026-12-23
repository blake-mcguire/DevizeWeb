"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const TYPE_MS = 75;
const DELETE_MS = 35;
const HOLD_MS = 2400;
const GAP_MS = 350;

/**
 * A headline line that types itself out with a blinking cursor, then deletes and types the
 * next phrase (Blake, 16 Dec 2026: "steal their typing header animation", the hero on
 * clickfunnels.com; our own code, not theirs).
 *
 * The page loads with the first phrase already written, so search engines, screen readers and
 * anyone who asked for reduced motion get it whole and still. With one phrase it stays put
 * and only the cursor blinks; with two or more it cycles. Every phrase is also laid out,
 * invisibly, in the same grid cell, so the line keeps the height of the longest phrase and
 * nothing under the headline jumps while it types.
 */
export function TypingText({ phrases, className }: { phrases: readonly string[]; className?: string }) {
  const [text, setText] = useState(phrases[0] ?? "");

  useEffect(() => {
    if (phrases.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let index = 0;
    let shown = phrases[0];
    let deleting = true;
    let timer = 0;

    const step = () => {
      if (deleting) {
        if (shown.length > 0) {
          shown = shown.slice(0, -1);
          setText(shown);
          timer = window.setTimeout(step, DELETE_MS);
          return;
        }
        deleting = false;
        index = (index + 1) % phrases.length;
        timer = window.setTimeout(step, GAP_MS);
        return;
      }
      const target = phrases[index];
      if (shown.length < target.length) {
        shown = target.slice(0, shown.length + 1);
        setText(shown);
        timer = window.setTimeout(step, TYPE_MS);
        return;
      }
      deleting = true;
      timer = window.setTimeout(step, HOLD_MS);
    };

    timer = window.setTimeout(step, HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [phrases]);

  // The words on screen are drawn from data-text by CSS (.typing-text in globals.css), so the
  // headline's own text is just the first phrase: search engines and screen readers don't get
  // every phrase run together, or a half-typed one.
  return (
    <span className={cn("grid justify-items-center", className)}>
      <span className="sr-only">{phrases[0]}</span>
      {phrases.map((phrase) => (
        <span key={phrase} aria-hidden="true" data-text={phrase} className="typing-text invisible col-start-1 row-start-1" />
      ))}
      <span aria-hidden="true" data-text={text} className="typing-text typing-live col-start-1 row-start-1" />
    </span>
  );
}
