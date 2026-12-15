import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostEditor } from "@/components/admin/post-editor";
import { radarNotes, readAdminPost } from "@/lib/blog/admin-posts";
import { getRepoStore } from "@/lib/repo-store";

export const metadata: Metadata = { title: "Edit post" };
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export default async function EditPostPage({ params }: Props) {
  const { slug } = await params;
  const store = getRepoStore();
  const post = await readAdminPost(store, slug);
  if (!post) notFound();
  const notes = await radarNotes(store, post.meta);
  return <PostEditor initial={{ slug: post.slug, sha: post.sha, meta: post.meta, body: post.body, live: post.live }} notes={notes} />;
}
