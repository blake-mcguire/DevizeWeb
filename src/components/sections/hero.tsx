import { ArrowLink, PageHero } from "@/components/page-parts";
import { LABEL, QUIZ } from "@/lib/offer-copy";

export default function Hero() {
  return (
    <PageHero
      // Repositioned 2026-11-30 (Blake): "We are strategic and implementation advisors for how
      // AI can be used to automate people's service business so they can work on the business
      // and not in it." DRAFT: for Blake to confirm.
      title={
        <>
          Scale your service business <span className="block text-[var(--color-lilac)]">without adding headcount.</span>
        </>
      }
      imageTop
      // 30 Nov 2026, Blake: not "advise you on what to change". The owner knows their
      // business; we know mapping workflows and automating the functions that carry the labor.
      // 1 Dec 2026, Blake: the old subhead ("Whoever automates first in your market...") named
      // no outcome, and made a competitive threat before the page had shown anything behind it;
      // the first-mover point now lives only in Why now, after the cited figures. The next draft
      // ("Every call answered, every quote out the same day...") spoke to one trade and one
      // function, and Devize automates whatever the business is held up by, in any trade. So the
      // subhead is the end state every owner is after: growth that doesn't cost more of them,
      // with the time it gives back made concrete. DRAFT: for Blake.
      subhead="A business that keeps growing without needing more of you. Your evenings, weekends and days off go back to being yours."
      lead={`Devize is an ${LABEL} for service-based businesses. We find where every hour goes, yours included, automate the work that eats the most of them, and keep measuring as you grow, so you get to work on the business instead of in it.`}
      // Wide screens (Blake, 30 Nov 2026): the link to the quiz sits in the white corner beside the
      // panel, so the panel's own copy of it shows only where there's no corner (phones, tablets).
      corner={
        <ArrowLink href={QUIZ.href} className="text-lg">
          {QUIZ.cta}
        </ArrowLink>
      }
      actionsClassName="lg:hidden"
    >
      <ArrowLink href={QUIZ.href} tone="light">
        {QUIZ.cta}
      </ArrowLink>
    </PageHero>
  );
}
