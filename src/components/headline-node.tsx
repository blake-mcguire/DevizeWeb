/**
 * The logo's two-pronged node, drawn large, for the home headline (src/components/typing-text.tsx): at the end of each round it carries
 * the last words off and turns into the first question again. Drawn as in the logo files (public/brand), with rings of one size, the
 * left, the middle and the right. Its color is the text color around it.
 */
export function HeadlineNode() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="1221 536 144 151" aria-hidden="true" fill="none" stroke="currentColor" className="headline-node">
      {/* Each prong's round ends sit inside the walls of the two rings it joins, so no seam shows. It counts as one unit long, so
          its dash can draw it in and out. */}
      <path d="M1281.9 644.3 1261.9 624.0" pathLength={1} strokeWidth="15" strokeLinecap="round" />
      <path d="M1303.4 641.1 1328.4 594.2" pathLength={1} strokeWidth="15" strokeLinecap="round" />
      <g>
        <circle cx="1249" cy="611" r="16.4" strokeWidth="11.6" />
      </g>
      <g>
        <circle cx="1294.8" cy="657.3" r="16.4" strokeWidth="11.6" />
      </g>
      <g>
        <circle cx="1337" cy="578" r="16.4" strokeWidth="11.6" />
      </g>
    </svg>
  );
}
