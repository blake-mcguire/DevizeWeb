import { refuse, sameOrigin } from "@/lib/admin-request";
import { PostError, createDraft } from "@/lib/blog/admin-posts";
import { getRepoStore } from "@/lib/repo-store";

/**
 * Starts a draft: { digest, ids } from "Start post from selected" on the radar page,
 * or {} for a blank "New post". Answers with the new draft's slug.
 */
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return refuse("Use the admin page.", 403);
  try {
    const body = (await request.json().catch(() => ({}))) as { digest?: string; ids?: unknown };
    const ids = Array.isArray(body.ids) ? body.ids.map(String).slice(0, 10) : [];
    const slug = await createDraft(getRepoStore(), { digest: body.digest, ids });
    return Response.json({ ok: true, slug });
  } catch (error) {
    const status = error instanceof PostError ? error.status : 500;
    return refuse((error as Error).message, status);
  }
}
