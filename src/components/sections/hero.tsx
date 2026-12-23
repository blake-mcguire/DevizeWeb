import { HeroActions, PageHero } from "@/components/page-parts";
import { TypingText } from "@/components/typing-text";
import { HOME_HERO } from "@/lib/offer-copy";

/**
 * The home page's opening (15 Dec 2026): Blake's AI Profit Sprint hero (HOME_HERO in
 * src/lib/offer-copy.ts), with his primary button (to the AI Profit Sprint page) and his trust line under it.
 * Since 17 Dec 2026 that button is the hero's only one, a size up and centred; the quiz's button is in the
 * stories section just below (Blake). Since 16 Dec 2026 the headline is Blake's question, the
 * bold line under it his $50M proof, and the lighter line what we do. Later that day he asked for
 * the hero's words and buttons to be centered ("the taglines in the hero and the buttons should be
 * centered"), and then every hero; the trust line is centered with them.
 */
export default function Hero() {
  return (
    <PageHero
      eyebrow={<span className="text-[var(--color-lilac)]">{HOME_HERO.eyebrow}</span>}
      title={
        <>
          {HOME_HERO.title}{" "}
          {/* Blake, 16 Dec: white fading into colour, as a gradient (.typing-bright in globals.css); since 23 Dec it
              ends in a calm lavender, as blue stays off the main words. Same weight as the line above. The caret's
              colour matches the gradient's end. */}
          <TypingText phrases={HOME_HERO.typed} className="typing-bright text-[#c6c6f1]" />
        </>
      }
      imageTop
      subhead={HOME_HERO.subhead}
      lead={HOME_HERO.lead}
    >
      <HeroActions quiz={false} />
      <p className="mx-auto mt-6 max-w-2xl text-[0.9375rem] leading-relaxed text-white/75">{HOME_HERO.trust}</p>
    </PageHero>
  );
}
