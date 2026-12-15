import { Eyebrow, H2, Section } from "@/components/page-parts";
import { StoryTabs } from "@/components/sections/story-tabs";
import { STORIES } from "@/lib/offer-copy";

/**
 * "Which of these sounds like you?" (15 Dec 2026, Blake: the problem statements "should be
 * formatted as telling stories to the business owners that they can resonate with", so that when
 * we position our services as the solution "it feels like we are talking to them"). Each story is
 * told to the reader, then answered by how we help. Later the same day (Blake: they "take up so
 * much screen space so early") they became tabs, one story at a time (StoryTabs). The words are
 * STORIES in src/lib/offer-copy.ts.
 *
 * Old links to #the-problem, #the-week, #difference and #why-devize land here.
 */
export function Stories() {
  return (
    <Section id="sound-familiar">
      <span id="the-problem" aria-hidden="true" className="block scroll-mt-24" />
      <span id="the-week" aria-hidden="true" className="block scroll-mt-24" />
      <span id="difference" aria-hidden="true" className="block scroll-mt-24" />
      <span id="why-devize" aria-hidden="true" className="block scroll-mt-24" />
      <div className="max-w-3xl">
        <Eyebrow>{STORIES.eyebrow}</Eyebrow>
        <H2 className="mt-3">{STORIES.head}</H2>
        <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">{STORIES.intro}</p>
      </div>

      <StoryTabs items={STORIES.items} helpLabel={STORIES.helpLabel} />

      <p className="mt-8 max-w-3xl font-[family-name:var(--font-display)] text-[1.375rem] leading-[1.2] text-[var(--color-brand)] md:text-[1.5rem]">{STORIES.close}</p>
    </Section>
  );
}
