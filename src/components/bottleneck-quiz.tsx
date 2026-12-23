"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { EMAIL, OFFER } from "@/lib/offer-copy";
import {
  CATEGORIES,
  CONSTRAINTS,
  USUAL_FIXES,
  bridge,
  confirmation,
  direction,
  ownPick,
  questionsFor,
  scoreQuiz,
  tradeOptionsFor,
  type QuizAnswers,
  type QuizQuestion,
  type SubId,
} from "@/lib/quiz";
import { CALL_SLOTS, QUIZ_CONSENT } from "@/lib/quiz-lead";

/**
 * The Bottleneck Finder. The flow and the constraint list are in src/lib/quiz.ts; this file
 * only walks the owner through it:
 *
 *   basics → outcome → the fork → biggest focus → "here's where we're heading" → diagnosis
 *   → "so it sounds like, if we could fix X, you could Y?" (or "not quite": pick it) →
 *   contact → the pitch.
 *
 * The contact step posts to /api/quiz-lead, which re-scores on the server. Each step pushes
 * an event to the Tag Manager data layer (quiz_start, quiz_answer, quiz_direction,
 * quiz_confirm, quiz_pick, quiz_contact, quiz_complete, quiz_book_slot) so the funnel can
 * be measured.
 *
 * The result ends on a next step, not "we'll be in touch": the owner picks when we should
 * call, saved with their lead through /api/quiz-lead/time. There's no booking page (Blake,
 * 30 Nov 2026): he calls in that window to set a time, sends a calendar invite, and the
 * Bottleneck Map itself is a phone call at that time.
 */

type Screen =
  | { kind: "question"; q: QuizQuestion }
  | { kind: "direction" }
  | { kind: "confirm" }
  | { kind: "pick" }
  | { kind: "contact" };

function screensFor(answers: QuizAnswers, confirmed: boolean | null): Screen[] {
  const out: Screen[] = [];
  for (const q of questionsFor(answers)) {
    out.push({ kind: "question", q });
    if (q.id === "focusGrowth" || q.id === "focusOps") out.push({ kind: "direction" });
  }
  // The confirmation only makes sense once there's a branch to have diagnosed.
  if (answers.branch === 0 || answers.branch === 1) {
    out.push({ kind: "confirm" });
    if (confirmed === false) out.push({ kind: "pick" });
    out.push({ kind: "contact" });
  }
  return out;
}

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

function track(event: string, data: Record<string, unknown> = {}) {
  try {
    const w = window as DataLayerWindow;
    (w.dataLayer ??= []).push({ event, ...data });
  } catch {
    // Analytics must never break the quiz.
  }
}

const LINK = "font-bold text-[var(--color-brand)] underline decoration-[var(--color-brand)]/30 underline-offset-4 hover:decoration-[var(--color-brand)]";
const PRIMARY =
  "inline-flex h-14 items-center justify-center rounded-full bg-[var(--color-panel)] px-8 text-[1.0625rem] font-bold tracking-[-0.01em] text-white transition-[transform,background-color] duration-200 hover:-translate-y-[1px] hover:bg-[var(--color-brand-hover,#191A49)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] focus-visible:ring-offset-2 disabled:opacity-60";
const SECONDARY =
  "inline-flex h-14 items-center justify-center rounded-full border-2 border-[var(--color-border)] bg-paper px-8 text-[1.0625rem] font-bold text-[var(--color-ink)] transition-colors hover:border-[var(--color-brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] focus-visible:ring-offset-2";
const INPUT =
  "mt-1.5 block w-full rounded-lg border-2 border-[var(--color-border)] bg-paper px-4 py-3 text-[1.0625rem] text-[var(--color-ink)] focus:border-[var(--color-brand)] focus:outline-none";
const HEADING = "mt-8 text-[1.625rem] font-extrabold leading-snug tracking-[-0.025em] text-[var(--color-ink)] outline-none md:text-[2rem]";

function Choice({ label, selected, onClick }: { label: string; selected?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "flex w-full items-center justify-between gap-4 rounded-lg border-2 bg-paper px-5 py-4 text-left text-[1.0625rem] font-bold text-[var(--color-ink)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] focus-visible:ring-offset-2",
        selected ? "border-[var(--color-brand)]" : "border-[var(--color-border)] hover:border-[var(--color-brand)]"
      )}
    >
      {label}
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="none" className="shrink-0 text-[var(--color-brand)]">
        <path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

function Card({ step, title, children, dark }: { step: string; title: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className={cn("rounded-lg p-6", dark ? "bg-[var(--color-panel)] text-white" : "border border-[var(--color-border)] bg-paper")}>
      <p className={cn("text-sm font-bold uppercase tracking-[0.08em]", dark ? "text-white/75" : "text-[var(--color-ink-muted)]")}>
        {step} · {title}
      </p>
      <p className={cn("mt-3 leading-relaxed", dark ? "" : "text-[var(--color-ink)]")}>{children}</p>
    </div>
  );
}

/**
 * The last section of the result: a next step while the owner is still nodding. They pick
 * when we should call; on that call we set a time for the Bottleneck Map and send a calendar
 * invite to the email they gave, which is shown so they can catch a typo.
 */
function BookingStep({ leadId, email, fit }: { leadId: string | null; email: string; fit: boolean }) {
  const [slot, setSlot] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Bold pass 30 Nov 2026 (DRAFT, for Blake): tightened, and Blake named as the caller (as in
  // QUIZ_CONSENT). The process is unchanged: the owner picks a window, Blake calls in it to set a
  // time, then sends a calendar invite, and the Map itself is a phone call, not a video meeting.
  // 1 Dec 2026 (Blake): the call is the fuller picture after this quick read.
  const intro = fit
    ? // 14 Dec 2026: the fit call, in Blake's AI Profit Sprint copy (section 9). DRAFT: for Blake.
      `Fifteen minutes on the phone, not a video meeting. No logins, no uploads, no pitch deck. We check what your answers pointed to and give you a straight answer on whether we think we can help.`
    : `We usually start with businesses of five or more people. Tell us when to call anyway, and we'll tell you straight whether we can help yet.`;

  async function choose(choice: string) {
    if (!leadId) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/quiz-lead/time", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id: leadId, slot: choice }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "We couldn't save that. Please try again, or email us.");
        return;
      }
      track("quiz_book_slot", { slot: choice });
      setSlot(choice);
    } catch {
      setError("We couldn't reach the server. Please try again, or email us.");
    } finally {
      setSaving(false);
    }
  }

  let booking: ReactNode;
  if (slot) {
    booking = (
      <p className="mt-6 rounded-lg border-l-4 border-[var(--color-brand)] bg-paper p-5 leading-relaxed text-[var(--color-ink)]">
        <span className="font-bold">Got it: {slot.charAt(0).toLowerCase() + slot.slice(1)}.</span>{" "}
        {`Blake will call the number you gave us then to set a time, and send the calendar invite to ${email}.`}
      </p>
    );
  } else {
    booking = (
      <>
        <p className="mt-6 font-bold text-[var(--color-ink)]">When&apos;s a good time to call you?</p>
        <p className="mt-1 leading-relaxed text-[var(--color-ink-soft)]">
          {`Pick a window. Blake will call you in it to set a time for your ${OFFER.name}, then send the calendar invite to ${email}.`}
        </p>
        <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {CALL_SLOTS.map((choice) => (
            <li key={choice}>
              <button
                type="button"
                disabled={saving || !leadId}
                onClick={() => choose(choice)}
                className="w-full rounded-lg border-2 border-[var(--color-border)] bg-paper px-5 py-4 text-left font-bold text-[var(--color-ink)] transition-colors hover:border-[var(--color-brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] focus-visible:ring-offset-2 disabled:opacity-60"
              >
                {choice}
              </button>
            </li>
          ))}
        </ul>
        {error && (
          <p role="alert" className="mt-3 font-bold text-[#B42318]">
            {error}
          </p>
        )}
      </>
    );
  }

  return (
    <div id="book" className="mt-10 scroll-mt-28 rounded-2xl bg-paper p-6 md:p-8">
      <h3 className="text-[1.5rem] font-extrabold tracking-[-0.025em] text-[var(--color-ink)]">Book your free {OFFER.name}</h3>
      <p className="mt-3 max-w-2xl leading-relaxed text-[var(--color-ink-soft)]">{intro}</p>
      {booking}
      <p className="mt-5 text-sm text-[var(--color-ink-muted)]">
        This result is a quick read from your answers, not a measurement. Rather email?{" "}
        <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Free ${OFFER.name}`)}`} className={LINK}>
          {EMAIL}
        </a>
      </p>
    </div>
  );
}

// The industry hub a visitor came from (/bottleneck?industry=<hub>). The page is static, so
// this is null on the server and while hydrating, then the address's value in the browser.
const noop = () => () => {};
const useHubParam = () =>
  useSyncExternalStore(
    noop,
    () => new URLSearchParams(window.location.search).get("industry"),
    () => null,
  );

export function BottleneckQuiz() {
  // From an industry hub's button: the first question's options for that industry
  // (tradeOptionsFor). One option is answered for them and the quiz opens on the next
  // question; several narrow the first question to those.
  const hub = useHubParam();
  const preset = useMemo(() => tradeOptionsFor(hub), [hub]);
  const presetTrade = preset?.length === 1 ? preset[0] : undefined;
  const [showAll, setShowAll] = useState(false);
  const narrow = preset && preset.length > 1 && !showAll ? preset : null;
  const start = presetTrade === undefined ? 0 : 1;

  const [step, setAt] = useState<number | null>(null);
  const at = step ?? start;
  const [picked, setAnswers] = useState<QuizAnswers>({});
  // An answer the visitor gives (Back to the first question) always beats the preset.
  const answers = useMemo(
    () => (presetTrade !== undefined && typeof picked.trade !== "number" ? { ...picked, trade: presetTrade } : picked),
    [picked, presetTrade],
  );
  const [confirmed, setConfirmed] = useState<boolean | null>(null);
  const [pick, setPick] = useState<SubId | null>(null);
  const [sent, setSent] = useState(false);
  const [leadId, setLeadId] = useState<string | null>(null);
  const [contact, setContact] = useState({ name: "", email: "" });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const started = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (preset) track("quiz_preset", { industry: hub });
  }, [hub, preset]);

  const screens = useMemo(() => screensFor(answers, confirmed), [answers, confirmed]);
  const screen = screens[Math.min(at, screens.length - 1)];
  const live = useMemo(() => scoreQuiz(answers, pick), [answers, pick]);

  // Move focus to each new screen's heading, so keyboard and screen-reader users follow along.
  useEffect(() => {
    if (started.current) heading.current?.focus();
  }, [at, sent]);

  function next() {
    setAt((n) => (n ?? start) + 1);
  }

  function answer(q: QuizQuestion, option: number) {
    if (!started.current) {
      started.current = true;
      track("quiz_start");
    }
    track("quiz_answer", { question: q.id, answer: q.options[option].label });
    setAnswers((a) => ({ ...a, [q.id]: option }));
    // Changing an earlier answer reopens the confirmation.
    setConfirmed(null);
    setPick(null);
    next();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/quiz-lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          company: form.get("company"),
          email: form.get("email"),
          tel: form.get("tel"),
          website: form.get("website"),
          answers,
          ...(pick ? { pick } : {}),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; id?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "We couldn't save that. Please try again.");
        return;
      }
      setLeadId(data.id ?? null);
      setContact({ name: String(form.get("name") ?? ""), email: String(form.get("email") ?? "") });
      track("quiz_contact");
      track("quiz_complete", { category: live.category, constraint: live.primary, confirmed: !live.picked, fit: live.fit });
      setSent(true);
    } catch {
      setError("We couldn't reach the server. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  // ---- The pitch -------------------------------------------------------------------------
  if (sent) {
    const score = live;
    const c = CONSTRAINTS[score.primary];
    const nextUp = score.secondary ? CONSTRAINTS[score.secondary] : null;
    return (
      <div aria-live="polite">
        <p className="text-[1.0625rem] font-bold text-[var(--color-brand)]">
          {/* 1 Dec 2026 (Blake): no "constraint" or "bottleneck" in what the owner reads. */}
          Where you&apos;re held up · {CATEGORIES[score.category].name}
        </p>
        <h2 ref={heading} tabIndex={-1} className="mt-2 font-[family-name:var(--font-display)] text-[2.125rem] leading-[1.06] text-[var(--color-ink)] outline-none md:text-[2.75rem]">
          {c.name}.
        </h2>
        <a
          href="#book"
          className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-[var(--color-panel)] px-6 font-bold text-white transition-colors hover:bg-[var(--color-brand-hover,#191A49)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] focus-visible:ring-offset-2"
        >
          Book your free {OFFER.name}
        </a>

        {score.reasons.length > 0 && (
          <ul className="mt-5 space-y-1.5 text-[var(--color-ink-soft)]">
            {score.reasons.map((r) => (
              <li key={r} className="flex gap-3">
                <span className="brand-dot mt-[0.62em] shrink-0" aria-hidden="true" />
                {r}
              </li>
            ))}
          </ul>
        )}

        {/* Bold pass 30 Nov 2026 (DRAFT, for Blake): the result's headings are rewritten from here
            down; the three card titles ("What we'd map" and so on) are locked and unchanged. */}
        <div className="mt-8 rounded-lg border-l-4 border-[var(--color-brand)] bg-paper p-5 md:p-6">
          <p className="font-bold text-[var(--color-ink)]">What it&apos;s costing you</p>
          <p className="mt-1.5 leading-relaxed text-[var(--color-ink-soft)]">{c.cost}</p>
          <p className="mt-4 font-bold text-[var(--color-ink)]">What fixing it gets you</p>
          <p className="mt-1.5 leading-relaxed text-[var(--color-ink-soft)]">{bridge(score)}</p>
        </div>

        <div className="mt-10">
          <h3 className="text-[1.375rem] font-extrabold tracking-[-0.025em] text-[var(--color-ink)]">{USUAL_FIXES.title}</h3>
          {/* Three fixes since the 30 Nov copy pass: "Do it yourself" takes the full row, the other two share the next. */}
          <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {USUAL_FIXES.items.map((item) => (
              <li key={item.title} className="rounded-lg border border-[var(--color-border)] bg-paper p-5 md:first:col-span-2">
                <p className="font-bold text-[var(--color-ink)]">{item.title}</p>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-[var(--color-ink-soft)]">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <h3 className="text-[1.375rem] font-extrabold tracking-[-0.025em] text-[var(--color-ink)]">{`Your course of attack for fixing ${c.name.toLowerCase()}`}</h3>
          <p className="mt-2 leading-relaxed text-[var(--color-ink-soft)]">{USUAL_FIXES.ours}</p>
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
            <Card step="1" title="What we'd map">
              {c.map}
            </Card>
            <Card step="2" title="What we'd automate" dark>
              {c.build}
            </Card>
            <Card step="3" title="How we'd know it worked">
              {c.measure}
            </Card>
          </div>
        </div>

        <div className="mt-10 border-y border-[var(--color-border)] py-7">
          <p className="font-bold text-[var(--color-ink)]">The order we&apos;d go in</p>
          {/* 17 Dec 2026, at Blake's word ("Yes, reword it"): no "read-only access". Documents first, then your
              admin lets us into just the systems the fix needs, as in the Sprint's "Safe, limited access." DRAFT: for Blake. */}
          <ol className="mt-3 space-y-2 text-[var(--color-ink-soft)]">
            <li>
              <span className="font-bold text-[var(--color-ink)]">1.</span> {"A look at the documents one person on your team sends, like your profit and loss report and vendor bills, to confirm where the costs and the leaks really are."}
            </li>
            <li>
              <span className="font-bold text-[var(--color-ink)]">2.</span> {`Fix ${c.name.toLowerCase()}, with a before number and a target. Your admin lets us into just the systems the fix needs, and can remove us at any time.`}
            </li>
            {nextUp && (
              <li>
                <span className="font-bold text-[var(--color-ink)]">3.</span> {`Then ${nextUp.name.toLowerCase()}, next in line from your answers.`}
              </li>
            )}
            <li>
              <span className="font-bold text-[var(--color-ink)]">{nextUp ? "4." : "3."}</span> {"Keep measuring, and go after whatever takes its place."}
            </li>
          </ol>
        </div>

        <BookingStep leadId={leadId} email={contact.email} fit={score.fit} />
      </div>
    );
  }

  // ---- Progress, shared by every screen before the pitch ---------------------------------
  const questionCount = questionsFor(answers).length;
  const answeredCount = questionsFor(answers).filter((q) => typeof answers[q.id] === "number").length;
  const label =
    screen.kind === "question"
      ? `Question ${Math.min(answeredCount + (typeof answers[screen.q.id] === "number" ? 0 : 1), questionCount)} of ${questionCount}`
      : screen.kind === "contact"
        ? "Last step"
        : "Checking in";
  const progress = (
    <>
      <div className="flex items-center justify-between gap-4 text-sm font-bold text-[var(--color-ink-soft)]">
        <span>{answers.branch === undefined && screen.kind === "question" ? "Getting started" : label}</span>
        {at > 0 && (
          <button type="button" onClick={() => setAt(Math.max(0, Math.min(at, screens.length - 1) - 1))} className={LINK}>
            Back
          </button>
        )}
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-paper" role="progressbar" aria-valuemin={0} aria-valuemax={screens.length} aria-valuenow={at} aria-label="Progress">
        <div className="h-full rounded-full bg-[var(--color-brand)] transition-[width] duration-300" style={{ width: `${(Math.min(at, screens.length) / Math.max(screens.length, 16)) * 100}%` }} />
      </div>
    </>
  );

  // ---- "Here's where we're heading" -----------------------------------------------------
  if (screen.kind === "direction") {
    const d = direction(answers);
    return (
      <div>
        {progress}
        <h2 ref={heading} tabIndex={-1} className={HEADING}>
          {d.title}
        </h2>
        <div className="mt-4 space-y-3 text-[1.0625rem] leading-relaxed text-[var(--color-ink-soft)]">
          {d.body.map((line, i) => (
            <p key={line} className={i < 2 ? "font-bold text-[var(--color-ink)]" : undefined}>
              {line}
            </p>
          ))}
        </div>
        <button
          type="button"
          className={cn(PRIMARY, "mt-8")}
          onClick={() => {
            track("quiz_direction");
            next();
          }}
        >
          Continue
        </button>
      </div>
    );
  }

  // ---- "So it sounds like…" --------------------------------------------------------------
  if (screen.kind === "confirm") {
    const score = scoreQuiz(answers);
    return (
      <div>
        {progress}
        <h2 ref={heading} tabIndex={-1} className={HEADING}>
          {confirmation(score)}
        </h2>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            className={PRIMARY}
            onClick={() => {
              track("quiz_confirm", { answer: "yes", constraint: score.primary });
              setConfirmed(true);
              setPick(null);
              next();
            }}
          >
            Yes, that&apos;s it
          </button>
          <button
            type="button"
            className={SECONDARY}
            onClick={() => {
              track("quiz_confirm", { answer: "not quite", constraint: score.primary });
              setConfirmed(false);
              next();
            }}
          >
            Not quite
          </button>
        </div>
      </div>
    );
  }

  // ---- "Which one is it, then?" ----------------------------------------------------------
  if (screen.kind === "pick") {
    const score = scoreQuiz(answers);
    const focusSub = ownPick(answers);
    const options = [...new Set([...score.candidates, ...(focusSub ? [focusSub] : [])])];
    return (
      <div>
        {progress}
        <h2 ref={heading} tabIndex={-1} className={HEADING}>
          Fair enough. Which of these is it, then?
        </h2>
        <ul className="mt-6 grid grid-cols-1 gap-3">
          {options.map((id) => (
            <li key={id}>
              <Choice
                label={CONSTRAINTS[id].name}
                selected={pick === id}
                onClick={() => {
                  track("quiz_pick", { constraint: id });
                  setPick(id);
                  next();
                }}
              />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  // ---- Contact -----------------------------------------------------------------------------
  if (screen.kind === "contact") {
    return (
      <div>
        {progress}
        {/* Bold pass 30 Nov 2026 (DRAFT, for Blake): the result shows on the next screen rather than
            being sent, so the heading asks who it's for. */}
        <h2 ref={heading} tabIndex={-1} className={HEADING}>
          Your course of attack is ready. Who&apos;s it for?
        </h2>
        <p className="mt-2 text-[var(--color-ink-soft)]">{"It's on the next screen: what we'd map, what we'd automate and how we'd know it worked."}</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block text-sm font-bold text-[var(--color-ink)]">
            Your name
            <input name="name" required autoComplete="name" className={INPUT} />
          </label>
          <label className="block text-sm font-bold text-[var(--color-ink)]">
            Business name <span className="font-normal text-[var(--color-ink-muted)]">(optional)</span>
            <input name="company" autoComplete="organization" className={INPUT} />
          </label>
          <label className="block text-sm font-bold text-[var(--color-ink)]">
            Email
            <input name="email" type="email" required autoComplete="email" className={INPUT} />
          </label>
          <label className="block text-sm font-bold text-[var(--color-ink)]">
            Mobile number
            <input name="tel" type="tel" required autoComplete="tel" inputMode="tel" className={INPUT} />
          </label>
          {/* Honeypot: hidden from people, tempting to bots. */}
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          {error && (
            <p role="alert" className="font-bold text-[#B42318]">
              {error}
            </p>
          )}
          <button type="submit" disabled={sending} className={PRIMARY}>
            {sending ? "Sending…" : "Show my course of attack"}
          </button>
          <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
            {QUIZ_CONSENT}{" "}
            <Link href="/sms-terms" className="underline underline-offset-2">
              SMS Terms
            </Link>
            {" · "}
            <Link href="/privacy" className="underline underline-offset-2">
              Privacy
            </Link>
          </p>
        </form>
      </div>
    );
  }

  // ---- A question ----------------------------------------------------------------------
  const q = screen.q;
  // The kind-of-business question, arriving from a hub that covers several: just those, then
  // the catch-all (always last), and a link to every option.
  const shown =
    q.id === "trade" && narrow
      ? [...new Set([...narrow, q.options.length - 1])]
      : q.options.map((_, i) => i);
  const long = shown.length > 8;
  return (
    <div>
      {progress}
      <h2 ref={heading} tabIndex={-1} className={HEADING}>
        {q.question}
      </h2>
      {q.hint && <p className="mt-2 text-[var(--color-ink-soft)]">{q.hint}</p>}
      <ul className={cn("mt-6 grid grid-cols-1 gap-3", long && "sm:grid-cols-2")}>
        {shown.map((i) => (
          <li key={q.options[i].label}>
            <Choice label={q.options[i].label} selected={answers[q.id] === i} onClick={() => answer(q, i)} />
          </li>
        ))}
      </ul>
      {q.id === "trade" && narrow && (
        <button type="button" onClick={() => setShowAll(true)} className={cn(LINK, "mt-5")}>
          See every kind of business
        </button>
      )}
    </div>
  );
}
