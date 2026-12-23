import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { ADVERTISER_GUIDE } from "@/lib/menu";
import { ADS_FINE_PRINT, CONTACT_LINE, OFFER, QUIZ } from "@/lib/offer-copy";

/**
 * Small building blocks for the marketing pages. Plain server components: all the
 * words render into the first HTML response. The look lives in the .site-chrome part
 * of globals.css, scoped so that the prospect pages under /a/ never get it.
 */

export const CONTAINER = "mx-auto w-full max-w-[76rem] px-5 md:px-6";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn(CONTAINER, className)}>{children}</div>;
}

// ---------------------------------------------------------------------------
// Links
// ---------------------------------------------------------------------------

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" className={className}>
      <path d="M2.5 9h12.5M10 3.75 15.25 9 10 14.25" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * The site's standard link: a round arrow and a bold label. `tone="light"` is for
 * navy and the purple panel, `tone="brand"` for white. A hash-only link stays a plain
 * <a>, so the browser's own scroll and :target both work.
 */
export function ArrowLink({
  href,
  children,
  tone = "brand",
  className,
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  tone?: "brand" | "light";
  className?: string;
  /** For a link whose words repeat down a page, like "Read the page". */
  ariaLabel?: string;
}) {
  const light = tone === "light";
  const inner = (
    <>
      <span
        className={cn(
          "grid h-11 w-11 shrink-0 place-items-center rounded-full transition-transform duration-200 group-hover:translate-x-1",
          light ? "bg-paper text-[var(--color-brand-hover,#191A49)]" : "bg-[var(--color-panel)] text-white"
        )}
      >
        <ArrowIcon />
      </span>
      {/* text-left: in a centered block (the heroes, 16 Dec 2026), wrapped lines stay beside the arrow. */}
      <span className={cn("text-left font-bold leading-snug tracking-[-0.015em]", light ? "text-white" : "text-[var(--color-brand)]")}>{children}</span>
    </>
  );
  const classes = cn(
    "group inline-flex items-center gap-3.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-offset-4",
    light ? "focus-visible:ring-white focus-visible:ring-offset-transparent" : "focus-visible:ring-[var(--color-brand)]",
    className
  );
  if (href.startsWith("#") || href.startsWith("mailto:")) {
    return (
      <a href={href} aria-label={ariaLabel} className={classes}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} aria-label={ariaLabel} className={classes}>
      {inner}
    </Link>
  );
}

// ---------------------------------------------------------------------------
// Type
// ---------------------------------------------------------------------------

/** The bold short line above a heading or above body text. */
export function Eyebrow({ children, className, dark = false }: { children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <p
      className={cn(
        "text-[1.0625rem] font-bold leading-snug tracking-[-0.015em] md:text-xl",
        dark ? "text-white" : "text-[var(--color-eyebrow,var(--color-brand))]",
        className
      )}
    >
      {children}
    </p>
  );
}

export function H2({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <h2
      id={id}
      className={cn(
        "font-[family-name:var(--font-display)] text-[2.125rem] md:text-[3rem] leading-[1.06] text-[var(--color-ink)]",
        className
      )}
    >
      {children}
    </h2>
  );
}

export function H3({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h3 className={cn("font-[family-name:var(--font-display)] text-[1.375rem] md:text-[1.625rem] leading-[1.18] text-[var(--color-ink)]", className)}>
      {children}
    </h3>
  );
}

// ---------------------------------------------------------------------------
// Sections
// ---------------------------------------------------------------------------

/**
 * A page section. `band` is a deep navy block with slanted edges, `tint` a faint warm sand
 * one, and plain is white. A band flips the colour tokens, so what's inside needs no
 * colours of its own.
 */
export function Section({
  id,
  band = false,
  tint = false,
  narrow = false,
  children,
  className,
}: {
  id?: string;
  band?: boolean;
  tint?: boolean;
  narrow?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-24",
        band && "on-navy slant bg-[var(--color-navy)]",
        tint && "bg-[var(--color-surface-raised)]"
      )}
    >
      <div className={cn("mx-auto w-full px-5 md:px-6", band ? "py-10 md:py-14" : "py-16 md:py-24", narrow ? "max-w-3xl" : "max-w-[76rem]", className)}>{children}</div>
    </section>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-lg border border-[var(--color-border)] bg-paper p-6 md:p-8", className)}>{children}</div>;
}

// ---------------------------------------------------------------------------
// Heroes
// ---------------------------------------------------------------------------

/** A full-bleed licensed brand image, darkened on the side the words sit on. */
export function HeroImage({ src, top = false }: { src: string; top?: boolean }) {
  return (
    <>
      {/* scale-[1.12]: hero-bg.jpg has small grey tick marks near its edges. This crops them out.
          The filter turns the photo's violet glow toward the navy and calms it (Blake, 23 Dec 2026: "Some of
          the purples being used still feel too vibrant"). Same photo, as the 5 Nov rule asks. */}
      <Image src={src} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className={cn("-z-20 scale-[1.12] object-cover [filter:hue-rotate(-20deg)_saturate(.55)]", top && "object-[50%_18%]")} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0F0D33]/90 via-[#0F0D33]/60 to-[#0F0D33]/15" />
    </>
  );
}

/**
 * A page's opening: the image, then everything in one column on it: the eyebrow, the big white
 * line, a bold subhead, one short paragraph and whatever comes after them (buttons, a link).
 * Blake, 15 Dec 2026: "the purple square on the right hand side of the screen that holds the
 * subheader is off putting", so the panel that overlapped the hero's lower edge is gone.
 */
export function PageHero({
  eyebrow,
  title,
  subhead,
  lead,
  imageTop = false,
  children,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  subhead?: ReactNode;
  lead?: ReactNode;
  /** Show the top of the image, so its busiest part sits away from the words. */
  imageTop?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-navy)]">
      {/* Blake, 5 Nov 2026: every hero keeps the original image, public/hero-bg.jpg. Do not swap it per page. */}
      <HeroImage src="/hero-bg.jpg" top={imageTop} />
      {/* Blake, 16 Dec 2026: every hero's words and buttons are centered ("Yes, center them"). */}
      <Container className="pb-16 pt-14 text-center md:pb-24 md:pt-24">
        {eyebrow && <div className="mb-5 text-[1.0625rem] font-bold text-[var(--color-on-dark-soft,#DFE1E9)] md:text-xl">{eyebrow}</div>}
        <h1 className="reveal mx-auto max-w-5xl font-[family-name:var(--font-display)] text-[2.625rem] leading-[1.05] text-white md:text-[4.25rem] md:leading-[1.03]">
          {title}
        </h1>
        {subhead && (
          <p className="mx-auto mt-6 max-w-3xl text-[1.25rem] font-bold leading-snug tracking-[-0.02em] text-white [text-wrap:pretty] md:mt-8 md:text-[1.5rem]">{subhead}</p>
        )}
        {lead && <p className="mx-auto mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-[var(--color-on-dark-soft,#DFE1E9)] [text-wrap:pretty] md:text-lg">{lead}</p>}
        {children && <div className="mt-8 md:mt-10">{children}</div>}
      </Container>
    </section>
  );
}

/**
 * The two asks in a hero (15 Dec 2026): the button, the way into the AI Profit Sprint (Blake's
 * copy, section 1), and the free quiz as the lighter link beside it. Since 16 Dec 2026 the button
 * goes to the Sprint page (OFFER.href), where the fit call is booked. Centered, like the heroes
 * they sit in (16 Dec 2026).
 */
export function HeroActions({ quiz = true }: { quiz?: boolean }) {
  // 17 Dec 2026 (Blake): on the home page the quiz's button moved "in the section below the hero", and "Im ready to
  // automate" became "larger and centered. not too much larger just a bit": the one button, alone and centred, a size up.
  if (!quiz) {
    return (
      <div className="flex justify-center">
        <Button href={OFFER.href} variant="white" size="xl">
          {OFFER.cta}
        </Button>
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8">
      <Button href={OFFER.href} variant="white" size="lg">
        {OFFER.cta}
      </Button>
      <ArrowLink href={QUIZ.href} tone="light">
        {QUIZ.cta}
      </ArrowLink>
    </div>
  );
}

/** Questions that open one at a time, with the plus that turns into a cross. What We Do and the AI Profit Sprint page. */
export function FaqList({ items, className }: { items: { q: string; a: ReactNode }[]; className?: string }) {
  return (
    <div className={cn("divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]", className)}>
      {items.map((item) => (
        <details key={item.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden">
            <span className="text-[1.125rem] font-bold leading-snug text-[var(--color-ink)]">{item.q}</span>
            <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[var(--color-brand)] text-[var(--color-brand)] transition-transform group-open:rotate-45">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            </span>
          </summary>
          <p className="mt-4 leading-relaxed text-[var(--color-ink-soft)]">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Lists and numbers
// ---------------------------------------------------------------------------

export function DotList({ items, className }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={cn("space-y-3 text-[var(--color-ink-soft)] leading-relaxed", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="brand-dot mt-[0.62em] shrink-0" aria-hidden="true" />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Gradient text only paints inside its own box, so a number wider than its column gets
 * its digits cut off. These sizes hold down to 320 wide: four numbers go two by two until
 * there's room for four across, and three across shrink with the screen.
 */
const BAND_LAYOUT: Record<number, { grid: string; number: string; cell: (i: number) => string }> = {
  2: {
    grid: "grid-cols-1 gap-y-9 sm:grid-cols-2",
    number: "text-[3.25rem] md:text-[4rem]",
    cell: (i) => (i === 0 ? "sm:pr-8" : "sm:border-l sm:border-[var(--color-border)] sm:pl-8"),
  },
  3: {
    grid: "grid-cols-1 gap-y-9 md:grid-cols-3",
    number: "text-[3.25rem] md:text-[clamp(2.75rem,5.4vw,4rem)]",
    cell: (i) => (i === 0 ? "md:pr-6 lg:pr-8" : "md:border-l md:border-[var(--color-border)] md:px-6 lg:px-8"),
  },
  4: {
    grid: "grid-cols-2 gap-x-5 gap-y-8 md:gap-x-8 md:gap-y-10 xl:grid-cols-4 xl:gap-x-0",
    number: "text-[clamp(2rem,10.2vw,2.5rem)] sm:text-[3.25rem] md:text-[4rem]",
    cell: (i) => (i === 0 ? "xl:pr-8" : "xl:border-l xl:border-[var(--color-border)] xl:px-8"),
  },
};

/**
 * Big numbers with short labels and thin rules between them. A number never prints
 * without its basis: date, place and trade (FTC substantiation statement).
 */
export function NumberBand({
  items,
  basis,
  className,
}: {
  items: { count: string; label: ReactNode }[];
  /** The small print under the numbers. Leave it out only where each label carries its own citation. */
  basis?: ReactNode;
  className?: string;
}) {
  const layout = BAND_LAYOUT[items.length] ?? BAND_LAYOUT[3];
  return (
    <div className={className}>
      <dl className={cn("grid", layout.grid)}>
        {items.map((item, i) => (
          <div key={item.count} className={cn("flex min-w-0 flex-col-reverse justify-end", layout.cell(i))}>
            <dt className="mt-2 font-bold leading-snug text-[var(--color-ink)]">{item.label}</dt>
            <dd className={cn("brand-text-gradient font-[family-name:var(--font-display)] leading-[1.05]", layout.number)}>{item.count}</dd>
          </div>
        ))}
      </dl>
      {basis && <p className="mt-8 max-w-4xl text-xs leading-relaxed text-[var(--color-ink-soft)]">{basis}</p>}
    </div>
  );
}

/**
 * Our own counted findings: the number large, what it is, and the basis right under
 * them. A number never prints without its date, place and trade.
 */
export function Findings({
  eyebrow,
  title,
  items,
  basis,
  className,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  items: { count: string; title: ReactNode; detail: ReactNode }[];
  basis: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="max-w-3xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <H2 className="mt-3">{title}</H2>
      </div>
      <ul className="mt-12 grid grid-cols-1 gap-y-10 md:grid-cols-3">
        {items.map((item, i) => (
          <li key={item.count} className={cn("min-w-0", BAND_LAYOUT[3].cell(i))}>
            <p className={cn("brand-text-gradient font-[family-name:var(--font-display)] leading-[1.05]", BAND_LAYOUT[3].number)}>{item.count}</p>
            <p className="mt-3 font-bold leading-snug text-[var(--color-ink)]">{item.title}</p>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--color-ink-soft)]">{item.detail}</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 max-w-4xl text-sm leading-relaxed text-[var(--color-ink-soft)]">{basis}</p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// The close
// ---------------------------------------------------------------------------

/**
 * One small call to action after a page's content. Since the 30 Nov repositioning it is
 * CONTACT_LINE in src/lib/offer-copy.ts; Blake's 5 Nov audit-and-roadmap line is in git history.
 * Bold pass 30 Nov 2026 (DRAFT, for Blake): the line itself was rewritten there, and no longer
 * repeats the call to action, which the button beside it (and the home heading above it) says.
 */
export const GET_IN_TOUCH = CONTACT_LINE;

/**
 * The close on every inner page: one modest strip, and the form itself is on the home page
 * (/#contact). It has no top padding of its own, because the white section above it
 * usually brings enough. After a navy band, pass the space in `className`.
 * `note` prints in small type under the strip. The trade pages use it for where the
 * comparison with rivals runs, because the sentence promises one and four of the six
 * trades have none yet.
 */
export function GetInTouch({ className, note }: { className?: string; note?: ReactNode }) {
  return (
    <section aria-label="Get in touch" className={cn("bg-paper", className)}>
      <Container className="pb-16 md:pb-24">
        <div className="on-navy flex flex-col gap-6 bg-[var(--color-panel)] px-6 py-7 md:flex-row md:items-center md:justify-between md:gap-12 md:px-10 md:py-9">
          <p className="max-w-3xl text-[1.0625rem] font-medium leading-relaxed text-white [text-wrap:pretty] md:text-[1.1875rem]">{GET_IN_TOUCH}</p>
          <Button href={OFFER.href} variant="white" className="shrink-0 self-start md:self-auto">
            {OFFER.cta}
          </Button>
        </div>
        {note && <p className="mt-4 max-w-4xl text-sm leading-relaxed text-[var(--color-ink-soft)]">{note}</p>}
      </Container>
    </section>
  );
}

/**
 * Google's third-party notices (the separate management fee, Business Profile being free) and
 * the link to Google's advertiser guide, which Google asks to be clearly visible wherever ads
 * or listing management is sold. Since 1 Dec 2026 that's only the unlisted /services/* pages
 * and /sample-audit, so it prints there, as the note under GetInTouch, and not in the footer.
 */
export function AdsFinePrint() {
  return (
    <>
      {ADS_FINE_PRINT.join(" ")}{" "}
      <a href={ADVERTISER_GUIDE.url} className="underline decoration-[var(--color-ink)]/25 underline-offset-4 hover:decoration-[var(--color-ink)]">
        {ADVERTISER_GUIDE.label}
      </a>
      .
    </>
  );
}

// ---------------------------------------------------------------------------
// Sources
// ---------------------------------------------------------------------------

export type Source = { label: string; url: string };

/**
 * Returns a function that prints a source's number, linked to the list at the
 * bottom of the page. Pass the same array to <Sources>, in the order the page
 * first cites them.
 */
export function citer(sources: Source[]) {
  return function Cite(...refs: Source[]) {
    return refs.map((ref, i) => {
      const n = sources.findIndex((s) => s.url === ref.url) + 1;
      if (n === 0) throw new Error(`Source missing from this page's list: ${ref.label}`);
      return (
        <sup key={ref.url} className="ml-px font-semibold">
          {i > 0 && ","}
          <a href={`#source-${n}`} aria-label={`Source ${n}: ${ref.label}`} className="text-[var(--color-brand)] no-underline hover:underline">
            {n}
          </a>
        </sup>
      );
    });
  };
}

/** Example searches, as chips. Plain-word examples, never volume figures. */
export function SearchChips({ searches, className }: { searches: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {searches.map((s) => (
        <li key={s} className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-1 text-sm text-[var(--color-ink)]">
          {s}
        </li>
      ))}
    </ul>
  );
}

/** Numbered sources for any outside fact on a page. */
export function Sources({
  items,
  read = "4 and 5 November 2026",
}: {
  items: Source[];
  read?: string;
}) {
  if (!items.length) return null;
  return (
    <div className="border-t border-[var(--color-border)] pt-6">
      <p className="text-sm font-bold text-[var(--color-ink)]">Where the outside facts come from</p>
      <ol className="mt-3 space-y-1.5 text-sm text-[var(--color-ink-soft)]">
        {items.map((s, i) => (
          <li key={s.url} id={`source-${i + 1}`} className="flex scroll-mt-24 gap-2">
            <span className="tabular-nums text-[var(--color-ink-muted)]">{i + 1}.</span>
            <a
              href={s.url}
              rel="noopener noreferrer"
              className="min-w-0 break-words underline decoration-[var(--color-ink)]/25 underline-offset-2 hover:decoration-[var(--color-ink)]"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs leading-relaxed text-[var(--color-ink-muted)]">We checked these on {read}.</p>
    </div>
  );
}
