/**
 * The pure parts of the "runs on its own" animation (src/components/runs-on-its-own.tsx), kept
 * apart from React so the tests can run them.
 */

/** 0 is the start frame (every branch grey, typed in by hand); 1 to 4 light one more branch each. */
export type Step = 0 | 1 | 2 | 3 | 4;

/**
 * One loop of the run, which plays on its own while the drawing is on screen: how long each step
 * holds before the next. The end frame holds longest, then it goes back to the grey start.
 */
export const SEQUENCE: readonly { step: Step; hold: number }[] = [
  { step: 0, hold: 1600 },
  { step: 1, hold: 2900 },
  { step: 2, hold: 2900 },
  { step: 3, hold: 2600 },
  { step: 4, hold: 5000 },
];

/** One step as a sentence for screen readers. The last step's note already ends in a full stop. */
export function stepSentence(label: string, events: readonly string[]): string {
  const body = events.join(", ");
  return `${label}: ${body}${/[.!?]$/.test(body) ? "" : "."}`;
}

/** A branch label on two lines in the drawing: the first word, then the rest ("Winning" / "the work"). */
export function splitLabel(label: string): [string, string] {
  const at = label.indexOf(" ");
  return at === -1 ? [label, ""] : [label.slice(0, at), label.slice(at + 1)];
}
