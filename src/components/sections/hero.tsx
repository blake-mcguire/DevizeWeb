import { HeroActions, PageHero } from "@/components/page-parts";
import { HOME_HERO } from "@/lib/offer-copy";

/**
 * The home page's opening (15 Dec 2026): Blake's AI Profit Sprint hero (HOME_HERO in
 * src/lib/offer-copy.ts), with his primary button, the fit call, and his trust line under it.
 * The quiz stays as the lighter second step. The headline is Blake's original tagline.
 */
export default function Hero() {
  return (
    <PageHero
      eyebrow={<span className="text-[var(--color-lilac)]">{HOME_HERO.eyebrow}</span>}
      title={
        <>
          {HOME_HERO.title} <span className="block text-[var(--color-lilac)]">{HOME_HERO.accent}</span>
        </>
      }
      imageTop
      subhead={HOME_HERO.subhead}
    >
      {/* native: a plain anchor, so the click scrolls to the form on this page every time. */}
      <HeroActions native />
      <p className="mt-6 max-w-2xl text-[0.9375rem] leading-relaxed text-white/75">{HOME_HERO.trust}</p>
    </PageHero>
  );
}
