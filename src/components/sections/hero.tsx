import { HeroArt } from "@/components/hero-art";
import { Container, HeroActions } from "@/components/page-parts";
import { TypingText } from "@/components/typing-text";
import { HOME_HERO } from "@/lib/offer-copy";

/**
 * The home page's opening (15 Dec 2026): Blake's AI Profit Sprint hero (HOME_HERO in
 * src/lib/offer-copy.ts), with his primary button (to the AI Profit Sprint page) and his trust line under it.
 * Since 17 Dec 2026 that button is the hero's only one, a size up and centred; the quiz's button is in the
 * stories section just below (Blake). Since 16 Dec 2026 the headline is Blake's question, the
 * bold line under it his $50M proof, and the lighter line what we do. Later that day he asked for
 * the hero's words and buttons to be centered ("the taglines in the hero and the buttons should be
 * centered"), and then every hero. On 28 Dec his hero kit put this page's words on the
 * left, with the wire loop beside them; the loop is "only for the home page".
 */
export default function Hero() {
  return (
    <section className="on-navy relative isolate overflow-hidden bg-[var(--color-navy)]">
      <div aria-hidden="true" className="dv-dots" />
      <div className="relative mx-auto max-w-[96rem]">
        <Container className="flex flex-col justify-center pt-12 md:min-h-[clamp(26rem,46vw,43rem)] md:py-16 lg:py-20">
          <div className="min-w-0 md:w-[56%]">
            <p className="mb-5 text-[1.0625rem] font-bold text-[var(--color-lilac)] md:text-xl">{HOME_HERO.eyebrow}</p>
            <h1 className="reveal font-[family-name:var(--font-display)] text-[2.625rem] leading-[1.05] text-[var(--color-ink)] md:text-[clamp(2.625rem,5.1vw,4.25rem)] md:leading-[1.03]">
              {HOME_HERO.title}{" "}
              {/* Blake, 16 Dec: white fading into color, as a gradient (.typing-bright in globals.css). It ends in the
                  site's light orange. Same weight as the line above, and the caret matches the gradient's end. */}
              <TypingText phrases={HOME_HERO.typed} className="typing-bright text-dz-pen" />
            </h1>
            <p className="mt-6 max-w-xl text-[1.25rem] font-bold leading-snug tracking-[-0.02em] text-[var(--color-ink)] [text-wrap:pretty] lg:text-[1.375rem]">{HOME_HERO.subhead}</p>
            <p className="mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-[var(--color-ink-soft)] [text-wrap:pretty] lg:text-lg">{HOME_HERO.lead}</p>
            <div className="mt-8 md:mt-9">
              <HeroActions quiz={false} />
              <p className="mt-6 max-w-xl text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">{HOME_HERO.trust}</p>
            </div>
          </div>
        </Container>
        {/* Beside the words, or under them on a phone. */}
        <HeroArt
          sizes="(min-width: 96rem) 49rem, (min-width: 48rem) 51vw, 100vw"
          className="h-[clamp(15rem,80vw,24rem)] pb-6 pt-2 md:absolute md:inset-y-0 md:right-0 md:-z-10 md:h-auto md:w-[51%] md:py-0"
        />
      </div>
    </section>
  );
}
