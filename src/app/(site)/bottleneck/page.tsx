import type { Metadata } from "next";
import { BottleneckQuiz } from "@/components/bottleneck-quiz";
import { Container, Eyebrow } from "@/components/page-parts";
import { longestPath } from "@/lib/quiz";

// 1 Dec 2026 (Blake): the quiz has one name everywhere (QUIZ in src/lib/offer-copy.ts), now the "AI Readiness Assessment"
// (17 Dec 2026; it was the "Personalized AI Roadmap"), a quick diagnostic
// built from the owner's answers; the next step is the 15-minute fit call (OFFER). No
// "bottleneck" or "constraint" in what the visitor reads. The address stays /bottleneck.
// 17 Dec 2026 (Blake, "Yes, put it back", after asking to "keep a service based focus"): "for service businesses" again.
export const metadata: Metadata = {
  title: "Your AI Readiness Assessment",
  description:
    "A quick diagnostic for service businesses: about three minutes of questions show where your business is held up, what it's costing you, and what we'd automate first.",
  alternates: { canonical: "/bottleneck" },
};

// Bold pass 30 Nov 2026 (DRAFT, for Blake): plain words for the two categories (getting the work,
// delivering it), and the third item names both goals the site sells.
const YOU_GET = [
  { title: "Where you're held up", body: "Whether you're stuck getting the work or delivering it, and the step inside it that's holding back your growth." },
  { title: "Your course of attack", body: "What we'd map, what we'd automate, and the one number that would prove it worked." },
  { title: "What it gets you", body: "How fixing it moves you toward the goal you pick, whether that's growth without hiring or your week back, and what comes after it." },
];

/**
 * The Bottleneck Finder (30 Nov 2026). The quiz itself is src/components/bottleneck-quiz.tsx
 * and its questions and scoring are src/lib/quiz.ts. Contact details are asked for just before the result
 * (/api/quiz-lead).
 */
export default function BottleneckPage() {
  return (
    <section className="bg-paper">
      <Container className="pb-20 pt-12 md:pb-28 md:pt-16">
        {/* On a phone the quiz comes straight after the title, and the list follows it. On a
            wide screen the title and list share the left column and the quiz sits beside them. */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-x-16 lg:gap-y-0">
          {/* Wide screens (Blake, 30 Nov 2026): the title stays on screen while the quiz scrolls,
              until the list below reaches it. The cell stretches with its grid row, which grows
              with the quiz beside it, and the sticky block can't leave the cell. top-28 clears
              the sticky site header (81px). */}
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            <div className="lg:sticky lg:top-28">
              <Eyebrow>Free, about three minutes</Eyebrow>
              {/* 1 Dec 2026 (Blake): the title is the name every link uses, so the click lands on what it
                  promised. The intro says it's a quick read from the answers, and where the fuller one is. */}
              <h1 className="mt-3 font-[family-name:var(--font-display)] text-[2.25rem] leading-[1.05] text-[var(--color-ink)] md:text-[3.5rem]">
                Get your AI Readiness Assessment.
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-[var(--color-ink-soft)]">
                {`A quick diagnostic, built from your answers. About ${longestPath()} questions show you where your business is held up, what it's costing you, and what we'd automate first. At the end, you can book a 15-minute fit call.`}
              </p>
            </div>
          </div>
          <div className="min-w-0 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-5 md:p-10 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            <BottleneckQuiz />
          </div>
          <ul className="min-w-0 space-y-5 border-t border-[var(--color-border)] pt-7 lg:col-start-1 lg:row-start-2 lg:mt-9">
            {YOU_GET.map((item) => (
              <li key={item.title}>
                <p className="font-extrabold text-[var(--color-ink)]">{item.title}</p>
                <p className="mt-1 leading-relaxed text-[var(--color-ink-soft)]">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
