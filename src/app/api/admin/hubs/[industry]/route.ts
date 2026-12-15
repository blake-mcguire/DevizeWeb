import { refuse, sameOrigin } from "@/lib/admin-request";
import { HubError, deleteIdea, saveHub, saveIdea } from "@/lib/hubs/admin";
import { getRepoStore } from "@/lib/repo-store";

/**
 * The hub editor's saves. PUT with kind "hub" saves, publishes or unpublishes the page;
 * kind "idea" writes an idea down (new or changed). DELETE ?idea=<slug> removes one.
 */
export const dynamic = "force-dynamic";

function failed(error: unknown) {
  if (error instanceof HubError) return Response.json({ ok: false, error: error.message, details: error.details }, { status: error.status });
  console.error("[hubs] save failed", error);
  return refuse((error as Error).message, 500);
}

export async function PUT(request: Request, ctx: { params: Promise<{ industry: string }> }) {
  if (!sameOrigin(request)) return refuse("Use the admin page.", 403);
  const { industry } = await ctx.params;
  try {
    const input = (await request.json()) as Record<string, unknown>;
    const meta = input.meta && typeof input.meta === "object" ? (input.meta as Record<string, unknown>) : {};
    const baseSha = typeof input.baseSha === "string" ? input.baseSha : null;
    if (input.kind === "hub") {
      const action = input.action === "publish" || input.action === "unpublish" ? input.action : "save";
      const result = await saveHub(getRepoStore(), { industry, action, baseSha, meta, intro: typeof input.intro === "string" ? input.intro : "" });
      return Response.json({ ok: true, ...result });
    }
    if (input.kind === "idea") {
      const result = await saveIdea(getRepoStore(), {
        industry,
        slug: typeof input.slug === "string" ? input.slug : "",
        baseSha,
        meta,
        body: typeof input.body === "string" ? input.body : "",
      });
      return Response.json({ ok: true, ...result });
    }
    return refuse("Unknown save.", 400);
  } catch (error) {
    return failed(error);
  }
}

export async function DELETE(request: Request, ctx: { params: Promise<{ industry: string }> }) {
  if (!sameOrigin(request)) return refuse("Use the admin page.", 403);
  const { industry } = await ctx.params;
  try {
    const slug = new URL(request.url).searchParams.get("idea") ?? "";
    return Response.json({ ok: true, ...(await deleteIdea(getRepoStore(), industry, slug)) });
  } catch (error) {
    return failed(error);
  }
}
