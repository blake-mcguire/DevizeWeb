import Image from "next/image";
import Link from "next/link";
import { PrintButton } from "@/components/blog/print-button";
import { JsonLd } from "@/components/json-ld";
import { ArrowLink, Container, DotList, Eyebrow, Sources } from "@/components/page-parts";
import { Button } from "@/components/ui/button";
import type { PostMeta } from "@/lib/blog/frontmatter";
import { readingMinutes, renderMarkdown, type TocEntry } from "@/lib/blog/markdown";
import { formatDate } from "@/lib/blog/format";
import { blogPostingSchema, breadcrumbSchema, postUrl } from "@/lib/blog/schema";
import { AUTHOR, CTA, RESOURCES, SERIES } from "@/lib/site";
import { QUIZ } from "@/lib/offer-copy";
import { hubIndustry } from "@/lib/hubs/industries";

/**
 * One post, laid out the Devize way. The public page (/blog/<slug>) and the admin's
 * full-page preview both render this, so a draft looks exactly as it will when live.
 *
 * Order: breadcrumb, H1 (the page's only one), subhead and byline, hero, TL;DR, the
 * body with its table of contents, the playbook download box (placed right after the
 * "From the Devize playbook" section), the author, the sources, the previous issue,
 * and the booking call to action.
 */

export type ArticlePost = PostMeta & { slug: string; body: string };

const PLAYBOOK_HEADING = /<h2 id="(from-the-devize-playbook[^"]*)"/;

/** Splits the body's HTML so the download box can sit at the end of the playbook section. */
function splitAtPlaybook(html: string): [string, string] {
  const m = PLAYBOOK_HEADING.exec(html);
  if (!m) return [html, ""];
  const next = html.indexOf("<h2 ", m.index + m[0].length);
  return next < 0 ? [html, ""] : [html.slice(0, next), html.slice(next)];
}

function Toc({ toc, className }: { toc: TocEntry[]; className?: string }) {
  return (
    <ol className={className}>
      {toc.map((entry) => (
        <li key={entry.id}>
          <a href={`#${entry.id}`} className="block py-1.5 text-[0.9375rem] leading-snug text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-brand)]">
            {entry.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

function PlaybookBox({ playbook }: { playbook: PostMeta["playbook"] }) {
  if (!playbook.title) return null;
  return (
    <aside aria-label="From the Devize playbook" className="print-keep on-navy my-10 rounded-lg bg-[var(--color-panel)] px-6 py-7 md:px-9 md:py-8">
      <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-lilac)]">Free resource</p>
      <p className="mt-2 text-[1.5rem] font-extrabold leading-tight tracking-[-0.025em] text-white md:text-[1.75rem]">{playbook.title}</p>
      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
        {playbook.url && (
          <Button href={playbook.url} native variant="white" className="no-print">
            {playbook.label || "Get the free resource"}
          </Button>
        )}
        <PrintButton className="text-white/90 hover:text-white" />
      </div>
      {playbook.url && <p className="mt-4 hidden text-sm text-white print:block">{playbook.url}</p>}
    </aside>
  );
}

function AuthorBox() {
  return (
    <section aria-label="About the author" className="print-keep mt-12 flex gap-5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-6 md:p-7">
      <Image src={AUTHOR.photo} alt="" width={72} height={72} className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-full object-cover" />
      <div className="min-w-0">
        <p className="text-[1.125rem] font-extrabold tracking-[-0.02em] text-[var(--color-ink)]">{AUTHOR.name}</p>
        <p className="text-[0.9375rem] font-semibold text-[var(--color-brand)]">{AUTHOR.role}</p>
        <p className="mt-2 text-[0.98rem] leading-relaxed text-[var(--color-ink-soft)]">{AUTHOR.bio}</p>
        <div className="no-print mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem] font-bold">
          {AUTHOR.linkedin && (
            <a href={AUTHOR.linkedin} rel="noopener me" className="text-[var(--color-brand)] hover:underline">
              Blake on LinkedIn
            </a>
          )}
          <Link href="/about" className="text-[var(--color-brand)] hover:underline">
            About Devize
          </Link>
        </div>
      </div>
    </section>
  );
}

/** The quiz (AI Readiness Assessment), started on the post's first industry when it has one (as the hub boxes do). */
function quizHref(industries: string[]): string {
  const industry = industries.find((slug) => hubIndustry(slug));
  return industry ? `${QUIZ.href}?industry=${industry}` : QUIZ.href;
}

export function PostArticle({
  post,
  previous,
  heroSrc,
  preview = false,
}: {
  post: ArticlePost;
  previous?: { slug: string; title: string };
  /** The admin preview passes a URL that can show an image not yet deployed. */
  heroSrc?: string;
  preview?: boolean;
}) {
  const { html, toc } = renderMarkdown(post.body);
  const [beforeBox, afterBox] = splitAtPlaybook(html);
  const boxInBody = Boolean(afterBox) || PLAYBOOK_HEADING.test(html);
  const minutes = readingMinutes(post.body);
  const words = post.body.split(/\s+/).filter(Boolean).length;
  const updated = post.updated && post.updated > post.date ? post.updated : "";
  const hero = heroSrc ?? post.heroImage;

  return (
    <article>
      <header className="bg-paper">
        <Container className="pb-8 pt-8 md:pb-10 md:pt-12">
          <nav aria-label="Breadcrumb" className="no-print text-[0.9375rem] text-[var(--color-ink-muted)]">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li>
                <Link href="/" className="hover:text-[var(--color-brand)] hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={RESOURCES.path} className="hover:text-[var(--color-brand)] hover:underline">
                  {RESOURCES.name}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="max-w-[16rem] truncate sm:max-w-md">
                {post.title}
              </li>
            </ol>
          </nav>
          {/* Only on paper: the brand and where the brief lives online. */}
          <p className="hidden text-sm font-bold print:block">
            Devize · {SERIES.name} · {postUrl(post.slug).replace(/^https:\/\//, "")}
          </p>

          <Eyebrow className="mt-7">{SERIES.name}</Eyebrow>
          <h1 className="mt-3 max-w-4xl font-[family-name:var(--font-display)] text-[2.375rem] leading-[1.06] text-[var(--color-ink)] md:text-[3.5rem] md:leading-[1.04]">
            {post.title}
          </h1>
          {post.dek && <p className="mt-5 max-w-3xl text-[1.1875rem] leading-relaxed text-[var(--color-ink-soft)] md:text-[1.3125rem]">{post.dek}</p>}

          <div className="mt-7 flex items-center gap-3.5">
            <Image src={AUTHOR.photo} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
            <div className="text-[0.9375rem] leading-snug">
              <p className="font-bold text-[var(--color-ink)]">
                By{" "}
                <Link href="/about" rel="author" className="hover:text-[var(--color-brand)] hover:underline">
                  {AUTHOR.name}
                </Link>
              </p>
              <p className="text-[var(--color-ink-muted)]">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {updated && (
                  <>
                    {" "}
                    · Updated <time dateTime={updated}>{formatDate(updated)}</time>
                  </>
                )}{" "}
                · {minutes} min read
              </p>
            </div>
          </div>
        </Container>
      </header>

      {hero && (
        <Container>
          <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-[var(--color-surface-raised)]">
            <Image src={hero} alt={post.heroAlt} fill priority sizes="(min-width: 1216px) 1168px, 100vw" className="object-cover" unoptimized={preview} />
          </div>
        </Container>
      )}

      <Container className="grid grid-cols-1 gap-12 pb-16 pt-10 md:pb-20 md:pt-12 lg:grid-cols-[minmax(0,1fr)_16rem] xl:gap-16">
        <div className="min-w-0 max-w-[46rem]">
          {post.tldr.length > 0 && (
            <section aria-label="TL;DR" className="print-keep on-navy mb-10 rounded-lg bg-[var(--color-navy)] px-6 py-6 md:px-8 md:py-7">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-lilac)]">TL;DR</p>
              <DotList items={post.tldr} />
            </section>
          )}

          {toc.length > 1 && (
            <details className="no-print mb-10 rounded-lg border border-[var(--color-border)] px-5 py-3 lg:hidden">
              <summary className="cursor-pointer py-1 font-bold text-[var(--color-ink)]">In this brief</summary>
              <Toc toc={toc} className="mt-2 pb-2" />
            </details>
          )}

          <div className="post-prose" dangerouslySetInnerHTML={{ __html: beforeBox }} />
          {boxInBody && <PlaybookBox playbook={post.playbook} />}
          {afterBox && <div className="post-prose" dangerouslySetInnerHTML={{ __html: afterBox }} />}
          {!boxInBody && <PlaybookBox playbook={post.playbook} />}

          <AuthorBox />

          {post.sources.length > 0 && (
            <div className="mt-12">
              <Sources items={post.sources.map((s) => ({ label: s.title ? `${s.name}: ${s.title}` : s.name, url: s.url }))} read={formatDate(post.date)} />
            </div>
          )}

          {previous && (
            <nav aria-label="Previous issue" className="no-print mt-12 border-t border-[var(--color-border)] pt-8">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-ink-muted)]">Previous issue</p>
              <ArrowLink href={`${SERIES.path}/${previous.slug}`}>{previous.title}</ArrowLink>
            </nav>
          )}
        </div>

        <aside className="no-print hidden lg:block" aria-label="In this brief">
          <div className="sticky top-28">
            {toc.length > 1 && (
              <>
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-ink-muted)]">In this brief</p>
                <Toc toc={toc} className="border-l-2 border-[var(--color-border)] pl-4" />
              </>
            )}
            <PrintButton className="mt-6 text-[0.9375rem] text-[var(--color-brand)]" />
          </div>
        </aside>
      </Container>

      <section aria-label="Work with Devize" className="no-print cta-diagonal on-navy">
        <Container className="flex flex-col gap-7 py-14 md:flex-row md:items-center md:justify-between md:py-16">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-display)] text-[2rem] leading-[1.1] text-white md:text-[2.5rem]">{CTA.heading}</p>
            <p className="mt-3 leading-relaxed text-white/85">{CTA.body}</p>
          </div>
          {/* 15 Dec 2026: the quiz beside the call, for the reader who isn't ready to talk. It
              starts on the post's first industry when it has one. */}
          <div className="flex shrink-0 flex-col gap-4">
            <Button href={CTA.bookingUrl} native variant="white" size="lg" className="self-start">
              {CTA.button}
            </Button>
            <ArrowLink href={quizHref(post.industries)} tone="light">
              {QUIZ.short}
            </ArrowLink>
          </div>
        </Container>
      </section>

      {!preview && (
        <JsonLd
          data={[
            blogPostingSchema(post, words),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: RESOURCES.name, path: RESOURCES.path },
              { name: post.title, path: `${SERIES.path}/${post.slug}` },
            ]),
          ]}
        />
      )}
    </article>
  );
}
