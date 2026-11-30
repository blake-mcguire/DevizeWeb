import type { Metadata } from "next";
import { BottleneckQuiz } from "@/components/bottleneck-quiz";
import { Container, Eyebrow } from "@/components/page-parts";
import { longestPath } from "@/lib/quiz";

export const metadata: Metadata = {
  title: "Find Your Bottleneck",
  description:
    "Find the constraint holding your service business back, in marketing and sales or in operations, and get a course of attack: what we'd advise, what we'd build and what we'd measure.",
  alternates: { canonical: "/bottleneck" },
};

const YOU_GET = [
  { title: "Your constraint", body: "Whether it's marketing and sales or operations and systems, and the specific step inside it that's capping your growth." },
  { title: "Your course of attack", body: "What we'd advise you to change, what we'd build to automate it, and the number we'd measure to prove it worked." },
  { title: "How it gets you there", body: "How fixing it moves you toward the goal you tell us about, and what comes next after it." },
];

/**
 * The Bottleneck Finder (30 Nov 2026). The quiz itself is src/components/bottleneck-quiz.tsx
 * and its questions and scoring are src/lib/quiz.ts. Contact details are asked for just before the result
 * (/api/quiz-lead).
 */
export default function BottleneckPage() {
  return (
    <section className="bg-white">
      <Container className="pb-20 pt-12 md:pb-28 md:pt-16">
        {/* On a phone the quiz comes straight after the title, and the list follows it. On a
            wide screen the title and list share the left column and the quiz sits beside them. */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-x-16 lg:gap-y-0">
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            <Eyebrow>The Bottleneck Finder</Eyebrow>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-[2.25rem] leading-[1.05] text-[var(--color-ink)] md:text-[3.5rem]">
              Find the one step holding your business back.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[var(--color-ink-soft)]">
              {`About ${longestPath()} quick questions and three minutes. Find where your business is stuck, what it's costing you, and the course of attack to fix it.`}
            </p>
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
