import Link from "next/link";
import { CaseStudies } from "@/components/case-studies";
import { JobFlow } from "@/components/industries/job-flow";
import { ArrowLink, Eyebrow, GetInTouch, H2, Section } from "@/components/page-parts";
import { industryBySlug } from "@/lib/industries";
import { QUIZ } from "@/lib/offer-copy";

/**
 * All that the six trade pages share, kept small on purpose, so the pages stay free to
 * differ everywhere else. The shared fine print (not legal advice, results, the extra
 * rules for healthcare and legal) is in the footer, on every page, and not repeated here.
 *
 * 30 Nov 2026 (Blake): "The Industry pages will be represented by case studies for each
 * specific industry we serve." Each page is now its own opening, the workflow map and that
 * trade's case studies. The listing, ads and review sections (and the sources they cited)
 * came off with the specific services; they're in git history.
 */

/**
 * The panel's link on a trade page's hero. 1 Dec 2026: the quiz (now the AI Readiness Assessment), the page's one main ask (it
 * was the call, which sent the reader off to the home page). The call stays at the bottom.
 */
export function TradeArrow() {
  return (
    <ArrowLink href={QUIZ.href} tone="light" className="max-w-[18rem] sm:max-w-none">
      {QUIZ.cta}
    </ArrowLink>
  );
}

export function Crumb({ name }: { name: string }) {
  return (
    <>
      <Link href="/industries" className="underline decoration-white/40 underline-offset-4 hover:decoration-white">
        Industries
      </Link>
      {" / "}
      {name}
    </>
  );
}

/**
 * The end of every trade page: that trade's case studies (nothing until there's one), then
 * the contact strip. Since 14 Dec the close offers the 15-minute fit call (CONTACT_LINE in
 * src/lib/offer-copy.ts), not a ranking comparison.
 */
export function TradeClose({ slug }: { slug: string }) {
  return (
    <>
      <CaseStudies industry={slug} tint />
      <GetInTouch />
    </>
  );
}

/**
 * Where a typical job gets stuck in this kind of business, and what AI can take on at each
 * step (30 Nov 2026 repositioning). It sits right under each trade page's hero. The steps
 * are our own reasoning about a typical shop, so the page says so, and they describe what
 * AI can do at a step, not work we've delivered. Since 17 Dec 2026 the steps are a flow chart
 * (src/components/industries/job-flow.tsx), each with its automation potential.
 */
export function WorkflowMap({ slug, noun }: { slug: string; noun: string }) {
  const industry = industryBySlug(slug);
  if (!industry) throw new Error(`No industry called ${slug}`);
  return (
    <Section id="workflow">
      {/* Bold pass 30 Nov 2026 (DRAFT, for Blake): the reader follows one job through, and the
          intro still says plainly that this is a typical map and theirs gets redrawn from their numbers. */}
      <div className="max-w-3xl">
        <Eyebrow>Where AI pays</Eyebrow>
        <H2 className="mt-3">{`Follow one job through ${noun}.`}</H2>
        <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">
          {/* 1 Dec 2026 (Blake): no two businesses are the same, but they share the same kinds of work. */}
          {/* 15 Dec 2026 (DRAFT, for Blake): each step's payoff in the mission's terms (a cost cut, revenue kept, hours back), and the map starts from the P&L like the offer. */}
          {`No two businesses are the same, but most share the same kinds of work. Here's how a job usually moves through ${noun}, where it tends to get stuck, and what AI can take on at each step: a cost cut, revenue that stops slipping away, or hours back. Yours gets drawn from your own P&L and systems before we build anything.`}
        </p>
      </div>
      {/* 17 Dec 2026 (Blake): the steps as a flow chart, each box opening its description and automation potential. */}
      <JobFlow steps={industry.workflow} className="mt-10" />
      {industry.workflowNote && <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[var(--color-ink-soft)]">{industry.workflowNote}</p>}
      {/* Copy pass 30 Nov 2026 (DRAFT, for Blake): the reader who has just seen the typical map can find their own step. */}
      <ArrowLink href={QUIZ.href} className="mt-10">
        {QUIZ.cta}
      </ArrowLink>
    </Section>
  );
}
