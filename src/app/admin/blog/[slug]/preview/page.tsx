import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostArticle } from "@/components/blog/post-article";
import { readAdminPost } from "@/lib/blog/admin-posts";
import { getRepoStore } from "@/lib/repo-store";

export const metadata: Metadata = { title: "Preview" };
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

/**
 * The saved version of a post laid out exactly as the public page will show it. The hero
 * comes through /api/admin/file, because a new upload isn't on the live site until the
 * post is published.
 */
export default async function PreviewPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await readAdminPost(getRepoStore(), slug);
  if (!post) notFound();
  const heroSrc = post.meta.heroImage ? `/api/admin/file?path=${encodeURIComponent(post.meta.heroImage)}` : undefined;
  return (
    <div className="-mx-5 -my-8 md:-mx-8">
      <p className="bg-amber-100 px-5 py-2 text-center text-sm font-bold text-amber-900">
        Preview of the last saved version{post.live ? "" : " (draft, not on the site)"}. Close this tab to keep editing.
      </p>
      <PostArticle post={{ ...post.meta, slug: post.slug, body: post.body }} heroSrc={heroSrc} preview />
    </div>
  );
}
