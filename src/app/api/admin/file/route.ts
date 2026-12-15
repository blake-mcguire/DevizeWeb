import { IMAGE_DIR } from "@/lib/blog/admin-posts";
import { getRepoStore } from "@/lib/repo-store";

/**
 * Serves an uploaded blog image straight from the repository, for the editor and the
 * draft preview: a new image isn't on the live site until the post is published.
 * Only files under public/images/blog/ can be read here.
 */
export const dynamic = "force-dynamic";

const TYPES: Record<string, string> = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", avif: "image/avif" };

export async function GET(request: Request) {
  const sitePath = new URL(request.url).searchParams.get("path") ?? "";
  const repoPath = `public${sitePath}`;
  const ext = sitePath.split(".").pop()?.toLowerCase() ?? "";
  if (!repoPath.startsWith(`${IMAGE_DIR}/`) || repoPath.includes("..") || !TYPES[ext]) {
    return new Response("Not found", { status: 404 });
  }
  const bytes = await getRepoStore().readBytes(repoPath);
  if (!bytes) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(bytes), { headers: { "Content-Type": TYPES[ext], "Cache-Control": "private, max-age=300" } });
}
