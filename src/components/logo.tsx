import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
  markOnly?: boolean;
  monochrome?: boolean;
  /** White wordmark and a light periwinkle mark, for navy backgrounds. */
  onDark?: boolean;
  title?: string;
};

// Encompasses the circuit-tree mark (x≈275–560) + the "devize" wordmark (x≈595–1724)
const FULL_VIEWBOX = "260 540 1480 420";
// Cropped to just the circuit-tree mark
const MARK_VIEWBOX = "260 540 310 420";

// Solid colours, no gradient (Blake, 23 Dec 2026: "Make the devize logo and favicon the deeper shade of
// purple ... it should be a solid color", then "The Devize Wording should still be black with the I
// apostrophe being the deeper purple"). On paper the word is near-black and the tree and the dot over the
// "i" are the brand deep indigo; on navy that indigo would vanish, so there the word is white and the
// tree and dot are the periwinkle used on dark.
const WORD = "#0F0D33";
const BRAND = "#262A67";
const ON_DARK_MARK = "#AAC8FE";

export default function Logo({
  className,
  markOnly = false,
  monochrome = false,
  onDark = false,
  title = "Devize",
}: LogoProps) {
  const viewBox = markOnly ? MARK_VIEWBOX : FULL_VIEWBOX;
  const inkFill = monochrome ? "currentColor" : onDark ? "#FFFFFF" : WORD;
  const markFill = monochrome ? "currentColor" : onDark ? ON_DARK_MARK : BRAND;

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

      {/* The dot over the "i", the signature: a ring like the tree's nodes (Blake, 23 Dec 2026: "make the accent
          above the I on devize a donut node like it is on the tree"). Same centre and size as the old solid dot,
          with the hole in the same proportion as the tree's rings. */}
      {!markOnly && (
        <path
          fill={markFill}
          fillRule="evenodd"
          d="M1294.8,634.5a22.8,22.8 0 1 0 0,45.6a22.8,22.8 0 1 0 0,-45.6z M1294.8,646.2a11.1,11.1 0 1 1 0,22.2a11.1,11.1 0 1 1 0,-22.2z"
        />
      )}

      {/* Circuit-tree mark */}
      <g fill={markFill}>
        <polygon points="434.3,705.3 411.6,690.1 411.6,614.1 380.9,592.3 393.9,573.8 434.3,602.3" />
        <polygon points="434.3,834 411.6,818.8 411.6,727.6 342.4,677.8 355.6,659.4 434.3,716" />
        <polygon points="434.3,843.6 434.3,917.9 411.6,946.3 411.6,854.9 301.7,772.2 315.3,754.1" />
        <polygon points="537.5,702.1 477.6,769.2 477.6,863.8 454.9,892.2 454.9,760.6 520.6,687" />
        <polygon points="476.9,723.9 454.3,750.3 454.3,663.5 486.7,623.6 504.3,637.9 476.9,671.6" />
        <path d="M338.6,681.2c-12.2,0-22.1-9.9-22.1-22.1c0-12.2,9.9-22.1,22.1-22.1c12.2,0,22.1,9.9,22.1,22.1C360.7,671.3,350.8,681.2,338.6,681.2z M338.6,648.3c-6,0-10.8,4.8-10.8,10.8c0,6,4.8,10.8,10.8,10.8s10.8-4.8,10.8-10.8C349.4,653.1,344.5,648.3,338.6,648.3z" />
        <path d="M377,598c-12.2,0-22.1-9.9-22.1-22.1c0-12.2,9.9-22.1,22.1-22.1c12.2,0,22.1,9.9,22.1,22.1C399.1,588,389.2,598,377,598z M377,565c-6,0-10.8,4.8-10.8,10.8c0,6,4.8,10.8,10.8,10.8s10.8-4.8,10.8-10.8C387.8,569.9,383,565,377,565z" />
        <path d="M503.6,643.3c-12.2,0-22.1-9.9-22.1-22.1c0-12.2,9.9-22.1,22.1-22.1s22.1,9.9,22.1,22.1C525.7,633.4,515.8,643.3,503.6,643.3z M503.6,610.4c-6,0-10.8,4.8-10.8,10.8c0,6,4.8,10.8,10.8,10.8s10.8-4.8,10.8-10.8C514.4,615.2,509.5,610.4,503.6,610.4z" />
        <path d="M298.1,777.5c-12.2,0-22.1-9.9-22.1-22.1s9.9-22.1,22.1-22.1c12.2,0,22.1,9.9,22.1,22.1S310.3,777.5,298.1,777.5z M298.1,744.5c-6,0-10.8,4.8-10.8,10.8c0,6,4.8,10.8,10.8,10.8s10.8-4.8,10.8-10.8C308.9,749.4,304.1,744.5,298.1,744.5z" />
        <path d="M536.8,708.4c-12.2,0-22.1-9.9-22.1-22.1c0-12.2,9.9-22.1,22.1-22.1c12.2,0,22.1,9.9,22.1,22.1C558.9,698.4,549,708.4,536.8,708.4z M536.8,675.4c-6,0-10.8,4.8-10.8,10.8c0,6,4.8,10.8,10.8,10.8c6,0,10.8-4.8,10.8-10.8C547.6,680.3,542.8,675.4,536.8,675.4z" />
      </g>
    </svg>
  );
}
