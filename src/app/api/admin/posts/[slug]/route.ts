import { refuse, sameOrigin } from "@/lib/admin-request";
import { PostError, savePost, type SaveInput } from "@/lib/blog/admin-posts";
import { getRepoStore } from "@/lib/repo-store";

/**
 * Saves a post from the editor. action "save" keeps a draft a draft (no site build);
 * "publish" checks it and pushes it to GitHub (which starts the Vercel build);
 * "unpublish" takes a live post back to a draft.
 */
export const dynamic = "force-dynamic";

export async function PUT(request: Request, ctx: { params: Promise<{ slug: string }> }) {
  if (!sameOrigin(request)) return refuse("Use the admin page.", 403);
  const { slug } = await ctx.params;
  try {
    const input = (await request.json()) as Partial<SaveInput>;
    const action = input.action === "publish" || input.action === "unpublish" ? input.action : "save";
    const result = await savePost(getRepoStore(), {
      slug,
      newSlug: typeof input.newSlug === "string" ? input.newSlug : undefined,
      baseSha: typeof input.baseSha === "string" ? input.baseSha : null,
      action,
      meta: input.meta && typeof input.meta === "object" ? input.meta : {},
      body: typeof input.body === "string" ? input.body : "",
    });
    return Response.json({ ok: true, ...result });
  } catch (error) {
    if (error instanceof PostError) {
      return Response.json({ ok: false, error: error.message, details: error.details }, { status: error.status });
    }
    console.error("[blog] save failed", error);
    return refuse((error as Error).message, 500);
  }
}
