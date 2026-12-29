import { cn } from "@/lib/cn";
import { LOGO } from "@/lib/colors";

type LogoProps = {
  className?: string;
  /** The ring and its two prongs by themselves, with no word. */
  markOnly?: boolean;
  monochrome?: boolean;
  /** White word and the lighter orange mark, for dark backgrounds. */
  onDark?: boolean;
  title?: string;
};

// The "devize" wordmark and the nodes over its "i". Cut so the letters' tops and feet land on whole pixels when the logo is 32, 40
// or 48 pixels tall (h-8, h-10, h-12): on an ordinary screen anything between pixels turns to gray fuzz (Blake, 29 Dec 2026:
// "the logo is grainy"). So use one of those three heights.
const WORD_VIEWBOX = "596 552.3 1129 387.4";
// The nodes, alone
export const MARK_VIEWBOX = "1213 552 158 138";

// The logo is the word with the nodes over its "i". Where it needs to be small, the nodes stand alone: here (markOnly) and in
// the tab icon (src/app/icon.svg). They replaced a circuit tree (Blake, 29 Dec 2026: "everywhere the original tree showed up"
// the two-pronged node "should now show up").
// Solid colors, no gradient. The nodes are orange (Blake, 29 Dec 2026: "Lets keep orange"), a lighter step of it on dark. The
// word stays near-black, or white on dark. Pages outside the site don't have the variables, so each has its value beside it.
const WORD = `var(--c-logo-word, ${LOGO.word})`;
const MARK = `var(--c-logo, ${LOGO.mark})`;
const ON_DARK_MARK = `var(--c-logo-on-dark, ${LOGO.onDark})`;

/** The dot over the "i", the signature: a ring, with two uneven prongs growing out of it, each ending in a node of its own (Blake,
 * 29 Dec 2026: "The dot above the I should remain as a node and should be the start of the other 2"). This is the small-size
 * drawing: a touch bigger and heavier than the logo files in public/, with each ring 7 pixels wide and its center open at 48 tall,
 * since the finer one broke up on ordinary screens. */
export function LogoNode() {
  return (
    <g fill="none" strokeWidth="16.1">
      <path d="M1282.8 649.4 1253.8 620.7" strokeWidth="18" />
      <path d="M1303.6 646.7 1333.9 595.2" strokeWidth="18" />
      <circle cx="1294.9" cy="661.3" r="20.15" />
      <circle cx="1241.7" cy="608.8" r="20.15" />
      <circle cx="1342.6" cy="580.6" r="20.15" />
    </g>
  );
}

export default function Logo({
  className,
  markOnly = false,
  monochrome = false,
  onDark = false,
  title = "Devize",
}: LogoProps) {
  const viewBox = markOnly ? MARK_VIEWBOX : WORD_VIEWBOX;
  const inkFill = monochrome ? "currentColor" : onDark ? "#FFFFFF" : WORD;
  const markStroke = monochrome ? "currentColor" : onDark ? ON_DARK_MARK : MARK;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      role="img"
      aria-label={title}
      className={cn("block", className)}
    >
      {/* Wordmark, omitted when markOnly */}
      {!markOnly && (
        <g fill={inkFill}>
          <path d="M756.8,797.9c0,32.8-26.8,60.2-59.6,60c-32.5-0.2-59.6-26.6-59.6-58.8c0-32.7,26.9-60.8,60-60.8h33.9v-40.6h-34.5c-54.9,0-100.2,44-100.4,98.8c-0.3,55.7,44.1,101.9,101,101.9c55.9,0,100.2-44.7,100.2-101V601.6h-41V797.9z" />
          <path d="M922.4,690.6c-59.2,0-99.7,46.8-99.7,104.7c0,60.4,44.7,103.1,102.2,103.1c32.3,0,62.9-13.2,81.9-36.8l-30.2-27.3c-12,14.9-30.2,24.8-52.1,24.8c-27.7,0-52.1-16.1-58.8-48.4h149.4v-12.8C1015.1,740.3,983.2,690.6,922.4,690.6z M866.1,773.4c7-27.7,29.4-43.5,54.6-43.5c26.9,0,47.2,18.2,50.9,43.5H866.1z" />
          <polygon points="1138.8,830.5 1077.5,697.6 1031.6,697.6 1125.6,891.3 1152.9,891.3 1247.2,697.6 1201.3,697.6" />
          <path d="M1274.5,697.6v193.7h41V697.6c-6.6,2.9-13.7,4.1-20.7,4.1C1287.8,701.8,1281.2,700.5,1274.5,697.6z" />
          <polygon points="1345.3,736.1 1458.3,736.1 1345.3,852.4 1345.3,891.3 1512.1,891.3 1512.1,852.8 1399.1,852.8 1512.1,736.1 1512.1,697.6 1345.3,697.6" />
          <path d="M1631.3,690.6c-59.2,0-99.7,46.8-99.7,104.7c0,60.4,44.7,103.1,102.2,103.1c32.3,0,62.9-13.2,81.9-36.8l-30.2-27.3c-12,14.9-30.2,24.8-52.1,24.8c-27.7,0-52.1-16.1-58.8-48.4H1724v-12.8C1724,740.3,1692.1,690.6,1631.3,690.6z M1575,773.4c7-27.7,29.4-43.5,54.6-43.5c26.9,0,47.2,18.2,50.9,43.5H1575z" />
        </g>
      )}

      <g stroke={markStroke}>
        <LogoNode />
      </g>
    </svg>
  );
}
