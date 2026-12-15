import { refuse, sameOrigin } from "@/lib/admin-request";
import { PostError, uploadImage } from "@/lib/blog/admin-posts";
import { getRepoStore } from "@/lib/repo-store";

/** An image from the editor, saved under public/images/blog/<slug>/ (it goes to GitHub when the post is published). Answers with its site path. */
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return refuse("Use the admin page.", 403);
  try {
    const form = await request.formData();
    const file = form.get("file");
    const slug = String(form.get("slug") ?? "");
    if (!(file instanceof File)) return refuse("No image was sent.", 400);
    const path = await uploadImage(getRepoStore(), slug, file);
    return Response.json({ ok: true, path });
  } catch (error) {
    return refuse((error as Error).message, error instanceof PostError ? error.status : 500);
  }
}
