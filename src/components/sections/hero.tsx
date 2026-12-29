import { HeroActions, PageHero } from "@/components/page-parts";
import { TypingText } from "@/components/typing-text";
import { HOME_HERO } from "@/lib/offer-copy";

/**
 * The home page's opening (15 Dec 2026): Blake's AI Profit Sprint hero (HOME_HERO in
 * src/lib/offer-copy.ts), with his primary button (to the AI Profit Sprint page) and his trust line under it.
 * Since 17 Dec 2026 that button is the hero's only one, a size up; the quiz's button is in the stories section just
 * below (Blake). Since 16 Dec 2026 the headline is Blake's question, the bold line under it his $50M proof, and the
 * lighter line what we do. On 28 Dec his hero kit put the words on the left with a wire loop beside them
 * (src/components/hero-art.tsx); since 29 Dec it is centered on the same picture as every other page: "center it and put it
 * behind the same type of hero background that the rest of the pages have".
 */
export default function Hero() {
  return (
    <PageHero
      eyebrow={<span className="text-[var(--color-lilac)]">{HOME_HERO.eyebrow}</span>}
      title={
        <span className="@container block text-[clamp(2.25rem,10.9vw,3.75rem)] md:text-[1em]">
          <TypingText lead={HOME_HERO.title} phrases={HOME_HERO.typed} ending={HOME_HERO.ending} />
        </span>
      }
      subhead={<span className="block [text-wrap:balance]">{HOME_HERO.subhead}</span>}
      lead={<span className="block [text-wrap:balance]">{HOME_HERO.lead}</span>}
    >
      <HeroActions quiz={false} />
      <p className="mx-auto mt-6 max-w-2xl text-[0.9375rem] leading-relaxed text-[var(--color-on-dark-soft)] [text-wrap:balance]">{HOME_HERO.trust}</p>
    </PageHero>
  );
}
