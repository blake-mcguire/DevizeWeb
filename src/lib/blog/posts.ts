import "server-only";

import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { parsePostFile, type PostMeta } from "./frontmatter";

/**
 * The posts the public site prints: content/blog/<slug>.md, read from disk when the
 * site is built. The filename is the URL. A file whose name starts with "_" (the
 * template) is never published.
 *
 * Drafts (draft: true) show under `next dev` so Blake can look at them locally, and
 * never in a production build: not on a page, in the sitemap or in the RSS feed.
 * Preview deployments are production builds too, so drafts stay off them as well.
 */

export type Post = PostMeta & { slug: string; body: string };

export const CONTENT_DIR = "content/blog";

function contentDir(): string {
  return path.join(process.cwd(), CONTENT_DIR);
}

export function showDrafts(): boolean {
  return process.env.NODE_ENV === "development";
}

function readAll(): Post[] {
  const dir = contentDir();
  if (!existsSync(dir)) return [];
  const posts: Post[] = [];
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".md") || file.startsWith("_")) continue;
    const slug = file.slice(0, -3);
    try {
      const { meta, body } = parsePostFile(readFileSync(path.join(dir, file), "utf8"));
      posts.push({ ...meta, slug, body });
    } catch (error) {
      // One broken file must not take the whole site down with it. The build log says which.
      console.error(`[blog] Skipped ${file}: ${(error as Error).message}`);
    }
  }
  return posts;
}

function byDateDesc(a: Post, b: Post): number {
  return b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug);
}

/** Every post the site prints, newest first. */
export function getPosts(): Post[] {
  const drafts = showDrafts();
  return readAll()
    .filter((p) => drafts || (!p.draft && /^\d{4}-\d{2}-\d{2}$/.test(p.date)))
    .sort(byDateDesc);
}

/** Published posts only, whatever the environment: the sitemap and the feed use these. */
export function getPublishedPosts(): Post[] {
  return readAll()
    .filter((p) => !p.draft && /^\d{4}-\d{2}-\d{2}$/.test(p.date))
    .sort(byDateDesc);
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}

/** The post published just before this one, for the "previous issue" link. */
export function previousPost(slug: string): Post | undefined {
  const posts = getPosts();
  const i = posts.findIndex((p) => p.slug === slug);
  return i >= 0 ? posts[i + 1] : undefined;
}

export function lastModified(post: Pick<PostMeta, "date" | "updated">): string {
  return post.updated && post.updated > post.date ? post.updated : post.date;
}

export { formatDate } from "./format";
