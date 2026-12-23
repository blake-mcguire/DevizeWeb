"use client";

import { useSyncExternalStore } from "react";

/**
 * True when the visitor has asked for less motion, followed live. The server, and the first paint
 * before the script runs, count as true, so a moving piece renders its still, finished frame until
 * the browser says motion is fine.
 */
const REDUCED = "(prefers-reduced-motion: reduce)";
const watch = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const now = () => window.matchMedia(REDUCED).matches;
const onServer = () => true;

export function useReducedMotion(): boolean {
  return useSyncExternalStore(watch, now, onServer);
}
