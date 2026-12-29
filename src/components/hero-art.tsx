import { cn } from "@/lib/cn";

/**
 * The wire loop from Blake's hero kit, made for the home page only (28 Dec 2026: "The hero image is only for the home page"). It
 * is decoration: no alt text, and it never takes a click. Not on the site since 29 Dec 2026, when that page got the same picture as
 * the others; kept in case it comes back.
 *
 * A plain <img>, not next/image: the files in public/hero/ are already the three sizes a screen needs, made from the
 * kit's 2088 px master as WebP, with its mint at half strength ("less of a minty color") and its lower left curve in the
 * palette's orange ("add a bit of orange hugh to the spiral on deep pine"). They come to 87, 164 and 284 KB; next/image
 * re-encoded the full-size one at more than twice the weight.
 */
export function HeroArt({ className, sizes }: { className?: string; sizes: string }) {
  return (
    <div aria-hidden="true" className={cn("dv-art", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        width={2088}
        height={1864}
        sizes={sizes}
        srcSet={[800, 1100, 1500].map((w) => `/hero/devize-deep-pine-${w}.webp ${w}w`).join(", ")}
        src="/hero/devize-deep-pine-1500.webp"
        fetchPriority="high"
        decoding="async"
        className="h-full w-full object-contain"
      />
    </div>
  );
}
