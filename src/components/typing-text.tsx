"use client";

import { useEffect, useRef } from "react";
import { LogoNode, MARK_VIEWBOX } from "@/components/logo";
import { HeadlineNode } from "@/components/headline-node";

// How long the text stays. Blake, 29 Dec 2026: 2600 was a touch short and 3200 a touch long.
const HOLD_MS = 2800;
const END_HOLD_MS = 2400;
const BLANK_MS = 180; // the line is empty this long before the next phrase

// From one letter to the next at most, and for a whole line at most, and how long each letter takes to come in or go. That is long
// against the pace, so the letters overlap and the line flows.
const TYPE = { pace: 38, line: 1100, fade: 220, ease: "cubic-bezier(0.25, 0.6, 0.3, 1)" };
const DELETE = { pace: 16, line: 480, fade: 160, ease: "cubic-bezier(0.4, 0, 0.4, 1)" };
// The ending is typed a little slower, so the eye can follow the orange through it.
const END_PACE = 52;
// How long after the "i" is typed the last of the orange gets to it; and from when, and for how long, it climbs the "i"
const TAIL_MS = 340;
const CLIMB = { delay: 40, duration: 460 };
const FORM_MS = 1000; // the node over the "i" fills with it, ring by ring
// The way out: from one letter to the next, how long each takes to go, and when and for how long the node travels home
const LEAVE = { pace: 28, fade: 180, home: 200, travel: 760 };
// Then it turns into the first question.
const SETTLE_MS = 360; // its rings glide to where the first letters will be
const PRONGS_MS = 180; // its prongs draw in
const FIRST_MS = 200; // the first letter starts to open
const GLIDE = "cubic-bezier(0.45, 0.05, 0.25, 1)";

// An "i" with no dot: the node is its dot.
const BARE_I = "\u0131";
// From the middle of a small letter up to the middle of the ring that sits on that "i", as a share of the type size, and where that
// ring is in the node's drawing (across and down, of MARK_VIEWBOX).
const DOT_RISE = 0.42;
const DOT = { x: 0.5184, y: 0.792 };
const X_HEIGHT = 0.546; // how tall that "i" is, as a share of the type size
const ROOM = 8; // px around each letter's copy, or a color drawn behind the letter stops short of its edges

/** A copy of a letter in the text, on its way in or out, and its middle on the screen. */
type Letter = { el: HTMLElement; x: number; y: number };
/** ... and when it comes in */
type Typed = Letter & { opens: number };

/**
 * The home headline. It opens as a question, `lead` and the first phrase, and types its way through the other phrases. After the last,
 * the whole headline is deleted and `ending` is typed. An orange runs through that as it comes in: along the words to the "i" of
 * "devize", up the "i", and into the logo's node, which forms on top as its dot. Then the words are deleted, the node goes to where
 * the headline starts and turns into the first question again.
 *
 * Blake, 16 Dec 2026, asked for a typing headline. 29 Dec 2026: "it should still come across like its being typed out"; for the end,
 * "take all of the text including Do you want to and turn into: Let us Devize a plan where the node goes above the devize logo", "like
 * a cherry on top of the text"; it "should form rather than just pop up"; and "when the text is loading a gradient should sweep through
 * until it gets to the I and go up to the top of the I and then fully dissapear once the Node has loaded, like its the color fuel for
 * the node". The word was the logo itself at first, and "the different text styles is a bit off putting", so it is in the headline's
 * type. For a while the node stood between all the phrases, tossing its rings like an AI chat that is thinking: "when the text is
 * changing phrases, it does not need the loading animation, it should be the typing animation".
 *
 * Each letter fades in at the place it will keep, one after the other, and out again the other way round, faster. That is all browser
 * animation, so it stays smooth when the page is busy. At rest the headline is plain text.
 *
 * The page loads with the question already written, so search engines, screen readers and anyone who asked for reduced motion get
 * it whole and still. Every phrase is also laid out, invisibly, in the same place, so the line keeps the height of the longest one,
 * nothing under the headline moves, and each word starts on the line it ends on. Give the parent a container (`@container`), so
 * the lines can fit themselves to it: a phrase is one line, or two on a phone.
 */
export function TypingText({ lead, phrases, ending }: { lead: string; phrases: readonly string[]; ending: readonly [string, string] }) {
  const rootRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const part = <T extends HTMLElement | SVGElement = HTMLElement>(name: string) => root.querySelector<T>(`[data-part="${name}"]`)!;
    const question = part("lead");
    const words = part("words");
    const before = part("before");
    const after = part("after");
    const letterBox = part("letters");
    const node = root.querySelector<SVGSVGElement>(".headline-node")!;
    const prongs = [...node.querySelectorAll("path")];
    const rings = [...node.querySelectorAll("g")].map((group) => ({ group, circle: group.querySelector("circle")! })); // left, middle, right
    const cherry = part<SVGSVGElement>("cherry");
    const everything = [question, words, before, after, cherry, node];

    let timer = 0;
    let running: Animation[] = [];

    const wait = (ms: number) => new Promise<void>((done) => (timer = window.setTimeout(done, ms)));
    const show = (parts: Element[]) => everything.forEach((el) => (el.style.visibility = parts.includes(el) ? "visible" : "hidden"));

    // A copy of each letter, exactly where the browser puts it in the finished text. A space is a beat of its own, as on a keyboard.
    const spell = (el: HTMLElement): (Letter | null)[] => {
      const drawn = el.dataset.text;
      if (drawn) {
        el.dataset.text = "";
        el.textContent = drawn;
      }
      const text = el.firstChild as Text;
      const box = letterBox.getBoundingClientRect();
      const { fontFamily, fontSize, fontStyle, lineHeight, color } = getComputedStyle(el);
      const range = document.createRange();
      const letters = [...text.data].map((char, i): Letter | null => {
        if (char === " ") return null;
        range.setStart(text, i);
        range.setEnd(text, i + 1);
        const { left, width, top: glyphTop, height } = range.getBoundingClientRect();
        const top = glyphTop - Math.floor((parseFloat(lineHeight) - height) / 2); // the browser rounds the same way
        const middle = 0.61 * parseFloat(fontSize); // of a small letter
        const copy = document.createElement("span");
        copy.className = "typing-letter";
        copy.dataset.char = char;
        // A moving letter is a picture that sits on whole pixels. So the part of a pixel left over goes inside it, or the letters
        // would twitch sideways when the plain text takes over.
        const inset = { x: left - Math.floor(left), y: top - Math.floor(top) };
        Object.assign(copy.style, {
          left: `${left - inset.x - box.left - ROOM}px`,
          top: `${top - inset.y - box.top - ROOM}px`,
          padding: `${inset.y + ROOM}px ${ROOM}px ${ROOM}px ${inset.x + ROOM}px`,
          transformOrigin: `${inset.x + ROOM + width / 2}px ${inset.y + ROOM + middle}px`,
          fontFamily,
          fontSize,
          fontStyle,
          color,
        });
        return { el: copy, x: left + width / 2, y: top + middle };
      });
      if (drawn) {
        el.textContent = "";
        el.dataset.text = drawn;
      }
      return letters;
    };

    const spellAll = (parts: HTMLElement[]) => {
      const beats = parts.flatMap((el, i) => (i ? [null, ...spell(el)] : spell(el)));
      letterBox.replaceChildren(...beats.flatMap((letter) => (letter ? [letter.el] : [])));
      return beats;
    };

    const go = (el: Element, keyframes: Keyframe[], delay: number, duration: number, easing = "linear", fill: FillMode = "both") =>
      running.push(el.animate(keyframes, { delay, duration, easing, fill }));

    // Runs what was set going with `during` in view, and leaves `then`, at rest.
    const finish = async (during: Element[], then: Element[]) => {
      show(during);
      await Promise.all(running.map((a) => a.finished));
      show(then);
      stop();
    };

    const stop = () => {
      letterBox.replaceChildren();
      running.forEach((a) => a.cancel());
      running = [];
    };

    // The ending's color. The node's orange runs along the words as they are typed, turning white behind it, gathers in the "i" and
    // climbs it. Once all is typed it leaves the "i" at the top, into the node: its ring there grows, each prong reaches out of that,
    // and another ring grows where it arrives. When the node is whole, no orange is left in the words.
    const pour = (letters: Typed[], typed: number) => {
      const at = letters.findIndex(({ el }) => el.dataset.char === BARE_I);
      const bare = letters[at];
      const size = parseFloat(getComputedStyle(before).fontSize);
      const box = letterBox.getBoundingClientRect();

      const { width, height } = cherry.getBoundingClientRect();
      cherry.style.left = `${Math.round(bare.x - DOT.x * width) - box.left}px`;
      cherry.style.top = `${Math.round(bare.y - DOT_RISE * size - DOT.y * height) - box.top}px`;

      // One strip of color lies behind all the letters up to the "i", 7 tails long: white, a tail from white to orange, then orange.
      // It starts far enough back that the newest letters are all orange.
      const tail = 1.9 * size;
      const [from, to] = [letters[0].el.offsetLeft + ROOM - 1.4 * size - tail, bare.el.offsetLeft + ROOM];
      for (const { el } of letters.slice(0, at)) {
        el.dataset.fuel = "along";
        el.style.backgroundSize = `${7 * tail}px 100%`;
        const strip = (x: number) => ({ backgroundPosition: `${x - 3 * tail - el.offsetLeft}px 0` });
        const duration = bare.opens - letters[0].opens + TAIL_MS;
        go(el, [strip(from), strip(to)], letters[0].opens, duration);
      }

      // Behind the "i" it stands upright, 4.7 times as tall as the letter: white, a blend, orange, a blend, white.
      const tall = X_HEIGHT * size;
      const foot = bare.y - box.top - bare.el.offsetTop + tall / 2;
      const column = (y: number) => ({ backgroundPosition: `0 ${foot - y * tall - 2.9 * tall}px` }); // y: the orange's lower end, in letters up
      bare.el.dataset.fuel = "up";
      bare.el.style.backgroundSize = `100% ${4.7 * tall}px`;
      go(bare.el, [column(-1.7), column(-0.05)], bare.opens + CLIMB.delay, CLIMB.duration, "cubic-bezier(0.3, 0, 0.4, 1)");
      go(bare.el, [column(-0.05), column(1.6)], typed + 120, FORM_MS - 120, "cubic-bezier(0.4, 0, 0.5, 1)", "forwards");

      const [leftProng, rightProng] = cherry.querySelectorAll("path");
      const [base, left, right] = cherry.querySelectorAll("circle");
      const grow = (ring: SVGCircleElement, delay: number) =>
        go(ring, [{ scale: "0" }, { scale: "1" }], typed + delay, 360, "cubic-bezier(0.3, 0, 0.2, 1)");
      const reach = (prong: SVGPathElement, delay: number) => {
        const long = prong.getTotalLength() + 1; // or rounding leaves its tip off
        const dash = (strokeDashoffset: number) => ({ strokeDasharray: `${long} ${2 * long}`, strokeDashoffset });
        go(prong, [dash(long), dash(0)], typed + delay, 300, "cubic-bezier(0.4, 0, 0.3, 1)");
      };
      grow(base, 0);
      reach(leftProng, 240);
      grow(left, 520);
      reach(rightProng, 360);
      grow(right, FORM_MS - 360);
    };

    const erase = (parts: HTMLElement[], pace: number, fade: number) =>
      spellAll(parts).forEach((letter, i, { length }) => {
        if (letter) go(letter.el, [{ opacity: 1 }, { opacity: 0 }], (length - 1 - i) * pace, fade, DELETE.ease);
      });

    // The ending is deleted, last letter first, and the node goes home as its "i" goes. Over the "i" it is the logo's sturdier small
    // drawing, at home the larger and finer one. So the large one takes over in the small one's place and shape, and turns into itself
    // on the way. Both are drawn in the same units, so only the size and place of the whole, and each ring and prong, have to change.
    const leave = async () => {
      erase([before, after], LEAVE.pace, LEAVE.fade);

      const spot = (ring: SVGCircleElement) => ({ x: ring.cx.baseVal.value, y: ring.cy.baseVal.value });
      const [base, left, right] = cherry.querySelectorAll("circle");
      const [ink, prongInk] = [base, cherry.querySelector("path")!].map((el) => parseFloat(getComputedStyle(el).strokeWidth));
      const radius = base.r.baseVal.value;
      const home = spot(rings[1].circle);
      const [from, to] = [cherry.getScreenCTM()!, node.getScreenCTM()!];
      const x = from.a * spot(base).x + from.e - (to.a * home.x + to.e);
      const y = from.d * spot(base).y + from.f - (to.d * home.y + to.f);
      // Where a ring of the small drawing is in the large one, with their middle rings in the same place
      const small = [left, base, right].map((ring) => ({ x: spot(ring).x + home.x - spot(base).x, y: spot(ring).y + home.y - spot(base).y }));

      const turn = (el: Element, keyframes: Keyframe[]) => go(el, keyframes, LEAVE.home, LEAVE.travel, GLIDE);

      go(cherry, [{ opacity: 1 }, { opacity: 0 }], LEAVE.home, 1);
      go(node, [{ opacity: 0 }, { opacity: 1 }], LEAVE.home, 1);
      turn(node, [{ transform: `translate(${x}px, ${y}px) scale(${from.a / to.a})` }, { transform: "none" }]);
      rings.forEach(({ group, circle }, i) => {
        const at = spot(circle);
        turn(group, [{ transform: `translate(${small[i].x - at.x}px, ${small[i].y - at.y}px)` }, { transform: "translate(0px, 0px)" }]);
        turn(circle, [
          { r: `${radius}px`, strokeWidth: `${ink}px` },
          { r: `${circle.r.baseVal.value}px`, strokeWidth: getComputedStyle(circle).strokeWidth },
        ]);
      });
      prongs.forEach((prong, i) => {
        // From wall to wall between its two small rings, its round ends inside the walls
        const [a, b] = [small[1], small[2 * i]];
        const apart = Math.hypot(b.x - a.x, b.y - a.y);
        const inset = (radius - ink / 2 + prongInk / 2) / apart;
        const start = { x: a.x + (b.x - a.x) * inset, y: a.y + (b.y - a.y) * inset };
        const reach = { x: (b.x - a.x) * (1 - 2 * inset), y: (b.y - a.y) * (1 - 2 * inset) };
        // Turned, sized and moved so that the prong as drawn lies there
        const [p, q] = [prong.getPointAtLength(0), prong.getPointAtLength(prong.getTotalLength())];
        const own = { x: q.x - p.x, y: q.y - p.y };
        const square = own.x ** 2 + own.y ** 2;
        const cos = (reach.x * own.x + reach.y * own.y) / square;
        const sin = (reach.y * own.x - reach.x * own.y) / square;
        const matrix = [cos, sin, -sin, cos, start.x - (cos * p.x - sin * p.y), start.y - (sin * p.x + cos * p.y)];
        turn(prong, [
          { transform: `matrix(${matrix.join(", ")})`, strokeWidth: `${prongInk / Math.hypot(cos, sin)}px` },
          { transform: "matrix(1, 0, 0, 1, 0, 0)", strokeWidth: getComputedStyle(prong).strokeWidth },
        ]);
      });

      await finish([cherry, node], [node]);
    };

    // The node's three rings glide into place and open into the first three letters. The prongs belong to the middle ring: they go where
    // it goes, and draw back into it.
    const open = (letters: Typed[]) =>
      rings.forEach(({ group, circle }, i) => {
        const { el, x, y, opens } = letters[i];
        const m = circle.getScreenCTM()!;
        const spot = `translate(${(x - m.e) / m.a - circle.cx.baseVal.value}px, ${(y - m.f) / m.d - circle.cy.baseVal.value}px)`;
        const glide = [{ transform: "translate(0px, 0px)" }, { transform: spot }];
        go(group, glide, 0, SETTLE_MS, GLIDE);
        go(circle, [{ transform: "scale(1)", opacity: 1 }, { transform: "scale(1.7)", opacity: 0 }], opens, TYPE.fade, TYPE.ease);
        go(el, [{ transform: "scale(0.5)" }, { transform: "scale(1)" }], opens, TYPE.fade, TYPE.ease);
        if (i !== 1) return;
        for (const prong of prongs) {
          const dash = (strokeDashoffset: number) => ({ strokeDasharray: "1 2", strokeDashoffset });
          go(prong, glide, 0, SETTLE_MS, GLIDE);
          go(prong, [dash(0), dash(1)], 0, PRONGS_MS, GLIDE);
          go(prong, [{ opacity: 1 }, { opacity: 0 }], PRONGS_MS - 60, 60);
        }
      });

    // What stays in view while these parts are typed or deleted
    const beside = (parts: HTMLElement[]) => (parts.includes(words) && !parts.includes(question) ? [question] : []);

    const type = async (parts: HTMLElement[], fromNode = false) => {
      const ends = parts.includes(before);
      const beats = spellAll(parts);
      const pace = Math.min(ends ? END_PACE : TYPE.pace, TYPE.line / beats.length);
      const first = fromNode ? FIRST_MS : 0;
      const letters = beats.flatMap((letter, i) => (letter ? [{ ...letter, opens: first + i * pace }] : []));
      for (const { el, opens } of letters) go(el, [{ opacity: 0 }, { opacity: 1 }], opens, TYPE.fade, TYPE.ease);
      if (fromNode) open(letters);
      if (ends) pour(letters, first + (beats.length - 1) * pace + TYPE.fade);
      const stays = [...beside(parts), ...(ends ? [cherry] : [])];
      await finish(fromNode ? [...stays, node] : stays, [...stays, ...parts]);
    };

    const clear = async (parts: HTMLElement[]) => {
      erase(parts, Math.min(DELETE.pace, DELETE.line / parts.reduce((n, el) => n + (el.dataset.text ?? el.textContent ?? "").length, 0)), DELETE.fade);
      await finish(beside(parts), beside(parts));
      await wait(BLANK_MS);
    };

    const run = async () => {
      for (;;) {
        for (const [i, phrase] of phrases.entries()) {
          if (i) {
            words.dataset.text = phrase;
            await type([words]);
          }
          await wait(HOLD_MS);
          await clear(i < phrases.length - 1 ? [words] : [question, words]);
        }
        await type([before, after]);
        await wait(END_HOLD_MS);
        await leave();
        words.dataset.text = phrases[0];
        await type([question, words], true);
      }
    };
    // Leaving the page cancels what is running, which ends the round here.
    run().catch(() => {});

    return () => {
      window.clearTimeout(timer);
      stop();
      words.dataset.text = phrases[0];
      show([question, words]);
    };
  }, [phrases]);

  // Apart from the question, the words on screen are drawn from data-text and data-char by CSS (.typing-words in globals.css). So
  // the headline's own text is just the question and its first phrase: search engines and screen readers don't get every phrase run
  // together, or half of one.
  return (
    <span ref={rootRef} className="typing-headline">
      <span data-part="lead" className="typing-lead">
        {lead}
        <HeadlineNode />
      </span>{" "}
      <span className="typing-line">
        <span className="sr-only">{phrases[0]}</span>
        {phrases.map((p) => (
          <span key={p} aria-hidden="true" data-text={p} className="typing-words invisible" />
        ))}
        <span aria-hidden="true" data-part="words" data-text={phrases[0]} className="typing-words" />
      </span>
      <span aria-hidden="true" className="typing-end">
        <span data-part="before" data-text={ending[0].replace("i", BARE_I)} className="typing-words" /> <br />
        <span data-part="after" data-text={ending[1]} className="typing-words" />
      </span>
      <svg aria-hidden="true" data-part="cherry" viewBox={MARK_VIEWBOX} className="typing-cherry">
        <LogoNode />
      </svg>
      <span aria-hidden="true" data-part="letters" className="absolute left-0 top-0" />
    </span>
  );
}
