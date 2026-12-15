import { ArrowLink, Eyebrow, H2, Section } from "@/components/page-parts";
import { Button } from "@/components/ui/button";
import { getPosts } from "@/lib/blog/posts";
import { getHubs } from "@/lib/hubs/content";
import { OFFER, PATHS, QUIZ } from "@/lib/offer-copy";
import { RESOURCES } from "@/lib/site";

/**
 * "Three ways to start" (Blake, 15 Dec 2026): one way in for each kind of visitor. Ready to talk
 * goes to the fit call (the form at #contact), and the AI Profit Sprint behind it. Want a starting
 * point goes to the roadmap quiz. Still exploring goes to the industry pages (#industries, lower
 * on this page) and, once it has a post or a guide, Resources. The first card is navy because it's the one
 * the page is for. The words are PATHS in src/lib/offer-copy.ts.
 */
export function StartPaths() {
  const hasResources = getPosts().length > 0 || getHubs().length > 0;
  const card = "flex min-w-0 flex-col rounded-lg p-6 md:p-8";
  const when = "text-sm font-bold uppercase tracking-[0.08em]";
  const title = "mt-3 text-[1.5rem] font-extrabold leading-snug tracking-[-0.025em]";
  return (
    <Section id="start-here">
      <div className="max-w-3xl">
        <Eyebrow>{PATHS.eyebrow}</Eyebrow>
        <H2 className="mt-3">{PATHS.head}</H2>
        <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">{PATHS.intro}</p>
      </div>
      <ol className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <li className={`${card} on-navy bg-[var(--color-navy)]`}>
          <p className={`${when} text-[var(--color-lilac)]`}>1 · {PATHS.ready.when}</p>
          <h3 className={`${title} text-white`}>{PATHS.ready.title}</h3>
          <p className="mt-3 leading-relaxed text-white/85">{PATHS.ready.body}</p>
          <div className="mt-auto flex flex-col gap-4 pt-8">
            <Button href="#contact" native variant="white" className="self-start">
              {OFFER.cta}
            </Button>
            <ArrowLink href="/ai-profit-sprint" tone="light">
              {PATHS.ready.link}
            </ArrowLink>
          </div>
        </li>
        <li className={`${card} border border-[var(--color-border)] bg-white`}>
          <p className={`${when} text-[var(--color-brand)]`}>2 · {PATHS.roadmap.when}</p>
          <h3 className={`${title} text-[var(--color-ink)]`}>{PATHS.roadmap.title}</h3>
          <p className="mt-3 leading-relaxed text-[var(--color-ink-soft)]">{PATHS.roadmap.body}</p>
          <div className="mt-auto pt-8">
            {/* The short name: the full one wraps inside a third-width card. */}
            <Button href={QUIZ.href}>{QUIZ.phone}</Button>
          </div>
        </li>
        <li className={`${card} border border-[var(--color-border)] bg-white`}>
          <p className={`${when} text-[var(--color-brand)]`}>3 · {PATHS.learn.when}</p>
          <h3 className={`${title} text-[var(--color-ink)]`}>{PATHS.learn.title}</h3>
          <p className="mt-3 leading-relaxed text-[var(--color-ink-soft)]">{PATHS.learn.body}</p>
          <div className="mt-auto flex flex-col gap-4 pt-8">
            <ArrowLink href="#industries">{PATHS.learn.cta}</ArrowLink>
            {hasResources && <ArrowLink href={RESOURCES.path}>{PATHS.learn.resources}</ArrowLink>}
          </div>
        </li>
      </ol>
    </Section>
  );
}
