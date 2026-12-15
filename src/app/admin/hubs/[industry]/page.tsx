import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HubEditor } from "@/components/admin/hub-editor";
import { listAdminPosts } from "@/lib/blog/admin-posts";
import { readAdminHub } from "@/lib/hubs/admin";
import { hubIndustry } from "@/lib/hubs/industries";
import { getRepoStore } from "@/lib/repo-store";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ industry: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry } = await params;
  return { title: `${hubIndustry(industry)?.name ?? "Hub"} hub` };
}

export default async function AdminHubPage({ params }: Props) {
  const { industry } = await params;
  if (!hubIndustry(industry)) notFound();
  const store = getRepoStore();
  const [hub, posts] = await Promise.all([readAdminHub(store, industry), listAdminPosts(store)]);
  return (
    <HubEditor
      industry={industry}
      initial={{
        sha: hub.sha,
        live: hub.live,
        meta: hub.meta,
        intro: hub.intro,
        ideas: hub.ideas.map((i) => ({ slug: i.slug, sha: i.sha, meta: i.meta, body: i.body })),
      }}
      posts={posts.map((p) => ({ slug: p.slug, title: p.meta.title || p.slug, live: p.live, tagged: p.meta.industries.includes(industry) }))}
    />
  );
}
