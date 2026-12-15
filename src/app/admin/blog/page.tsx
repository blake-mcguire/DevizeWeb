import type { Metadata } from "next";
import Link from "next/link";
import { NewPostButton } from "@/components/admin/new-post-button";
import { listAdminPosts } from "@/lib/blog/admin-posts";
import { unwrittenParts } from "@/lib/blog/frontmatter";
import { getRepoStore } from "@/lib/repo-store";

export const metadata: Metadata = { title: "Blog posts" };
export const dynamic = "force-dynamic";

export default async function AdminBlogPage() {
  const posts = await listAdminPosts(getRepoStore());

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-brand)]">The SMB AI Brief</p>
          <h1 className="mt-1 text-[2rem] font-extrabold leading-tight tracking-[-0.03em] text-[var(--color-ink)]">Blog posts</h1>
          <p className="mt-1 text-sm text-[var(--color-ink-muted)]">Start a post from the radar (tick stories, then Start post) or from a blank template.</p>
        </div>
        <NewPostButton />
      </div>

      {posts.length === 0 ? (
        <p className="text-[var(--color-ink-soft)]">No posts yet.</p>
      ) : (
        <ul className="divide-y divide-[var(--color-border)] rounded-lg border border-[var(--color-border)] bg-white">
          {posts.map((p) => {
            const left = p.live ? 0 : unwrittenParts(p.meta, p.body).length;
            return (
              <li key={p.slug} className="flex flex-wrap items-center gap-x-6 gap-y-2 px-5 py-4">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-[0.06em] ${p.live ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"}`}
                >
                  {p.live ? "Live" : "Draft"}
                </span>
                <div className="min-w-0 flex-1">
                  <Link href={`/admin/blog/${p.slug}`} className="text-[1.0625rem] font-bold text-[var(--color-ink)] hover:text-[var(--color-brand)]">
                    {p.meta.title || p.slug}
                  </Link>
                  <p className="text-sm text-[var(--color-ink-muted)]">
                    /blog/{p.slug} · {p.meta.date}
                    {p.meta.updated && ` · updated ${p.meta.updated}`}
                    {!p.live && ` · ${left ? `${left} part${left === 1 ? "" : "s"} still to write` : "ready to publish"}`}
                  </p>
                </div>
                <div className="flex gap-4 text-sm font-semibold">
                  <Link href={`/admin/blog/${p.slug}`} className="text-[var(--color-brand)] hover:underline">
                    Edit
                  </Link>
                  {p.live && (
                    <a href={`/blog/${p.slug}`} target="_blank" rel="noopener" className="text-[var(--color-brand)] hover:underline">
                      View live ↗
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
