import "server-only";

import { DIGEST_DIR } from "@/lib/radar/run";
import type { DigestJson } from "@/lib/radar/digest";
import type { RepoStore, RepoWrite } from "@/lib/repo-store";
import { aiSummaryMatches, publishBlockers, radarAiText } from "./checks";
import { todayCentral } from "./format";
import { isValidSlug, normalizeMeta, parsePostFile, serializePostFile, type PostMeta } from "./frontmatter";
import { CONTENT_DIR } from "./posts";
import { buildBlankDraft, buildDraft, type DraftItem } from "./template";

/**
 * What the admin editor does to post files, through the repository store: list them
 * (drafts included), start a draft, save, publish, unpublish. Drafts and uploaded images
 * are saved on Blake's Mac only. Publishing pushes the post file (draft: false) and the
 * images it uses to GitHub with the Mac's own git login, and that push starts the Vercel
 * build that puts the post on the site.
 */

export const TEMPLATE_PATH = `${CONTENT_DIR}/_template.md`;
export const IMAGE_DIR = "public/images/blog";

export type AdminPost = { slug: string; sha: string | null; meta: PostMeta; body: string; live: boolean };

export class PostError extends Error {
  status: number;
  details: string[];
  constructor(message: string, status = 400, details: string[] = []) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export function postPath(slug: string): string {
  return `${CONTENT_DIR}/${slug}.md`;
}

export async function listAdminPosts(store: RepoStore): Promise<AdminPost[]> {
  const entries = await store.list(CONTENT_DIR);
  const files = entries.filter((e) => e.type === "file" && e.name.endsWith(".md") && !e.name.startsWith("_"));
  const posts = await Promise.all(files.map((e) => readAdminPost(store, e.name.slice(0, -3))));
  return posts
    .filter((p): p is AdminPost => Boolean(p))
    .sort((a, b) => Number(a.live) - Number(b.live) || b.meta.date.localeCompare(a.meta.date) || a.slug.localeCompare(b.slug));
}

export async function readAdminPost(store: RepoStore, slug: string): Promise<AdminPost | null> {
  if (!isValidSlug(slug)) return null;
  const file = await store.read(postPath(slug));
  if (!file) return null;
  const { meta, body } = parsePostFile(file.content);
  return { slug, sha: file.sha, meta, body, live: !meta.draft };
}

async function freeSlug(store: RepoStore, base: string): Promise<string> {
  for (let n = 1; n < 50; n++) {
    const slug = n === 1 ? base : `${base}-${n}`;
    if (!(await store.read(postPath(slug)))) return slug;
  }
  throw new PostError("Too many drafts with the same name. Rename or delete some.");
}

/**
 * "Start post from selected" (with a digest and the picked story ids) or "New post"
 * (with neither). Only each story's feed title, source name and link travel from the
 * digest into the draft; its AI summary is never read here.
 */
export type RadarNote = { title: string; source: string; summary: string; angles: { industry: string; idea: string }[] };

/**
 * For the editor's side panel: the radar's AI summary and industry angles for each
 * story the post cites, from the digest it was started from. Read-only research; the
 * publish check in savePost keeps this text out of the post.
 */
export async function radarNotes(store: RepoStore, meta: { radarDigest: string; sources: { url: string }[] }): Promise<RadarNote[]> {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.radarDigest) || !meta.sources.length) return [];
  const file = await store.read(`${DIGEST_DIR}/${meta.radarDigest}.json`);
  if (!file) return [];
  try {
    const digest = JSON.parse(file.content) as DigestJson;
    const pool = [...digest.items, ...(digest.frontier ?? []), ...digest.candidates];
    return meta.sources.flatMap((s) => {
      const c = pool.find((p) => p.link === s.url && p.scoredBy === "claude");
      return c ? [{ title: c.title, source: c.source, summary: c.summary, angles: c.angles ?? [] }] : [];
    });
  } catch {
    return [];
  }
}

export async function createDraft(store: RepoStore, opts: { digest?: string; ids?: string[] }): Promise<string> {
  const template = await store.read(TEMPLATE_PATH);
  if (!template) throw new PostError(`${TEMPLATE_PATH} is missing.`, 500);
  const date = todayCentral();

  let text: string;
  if (opts.digest && opts.ids?.length) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(opts.digest)) throw new PostError("Unknown digest.");
    const file = await store.read(`${DIGEST_DIR}/${opts.digest}.json`);
    if (!file) throw new PostError(`No digest for ${opts.digest}.`, 404);
    const digest = JSON.parse(file.content) as DigestJson;
    const pool = [...digest.items, ...digest.candidates];
    const items: DraftItem[] = [];
    for (const id of opts.ids) {
      const found = pool.find((c) => c.id === id);
      if (found && !items.some((i) => i.url === found.link)) items.push({ title: found.title, source: found.source, url: found.link });
    }
    if (!items.length) throw new PostError("None of the picked stories are in that digest.");
    text = buildDraft(template.content, { date, items, digest: opts.digest });
  } else {
    text = buildBlankDraft(template.content, date);
  }

  const slug = await freeSlug(store, `draft-${date}`);
  await store.save([{ path: postPath(slug), content: text }]);
  return slug;
}

export type SaveInput = {
  slug: string;
  newSlug?: string;
  baseSha?: string | null;
  action: "save" | "publish" | "unpublish";
  meta: Record<string, unknown>;
  body: string;
};

export async function savePost(store: RepoStore, input: SaveInput): Promise<{ slug: string; live: boolean; sha: string; deploys: boolean }> {
  const current = await store.read(postPath(input.slug));
  if (!current) throw new PostError("This post no longer exists.", 404);
  if (input.baseSha && current.sha && input.baseSha !== current.sha) {
    throw new PostError("This post changed since you opened it (in another tab or on GitHub). Reload to get the latest version, then make your change again.", 409);
  }
  const wasLive = !parsePostFile(current.content).meta.draft;
  const meta = normalizeMeta(input.meta);
  const body = String(input.body ?? "").replace(/\r\n?/g, "\n");
  const today = todayCentral();

  // A URL changes only while the post has never been live, so no published link breaks.
  const target = (input.newSlug ?? input.slug).trim();
  if (target !== input.slug) {
    if (wasLive) throw new PostError("A live post keeps its URL. Unpublish it first if it really has to change.");
    if (!isValidSlug(target)) throw new PostError("The URL slug may use only lowercase letters, numbers and hyphens.");
    if (await store.read(postPath(target))) throw new PostError(`Another post already uses /blog/${target}.`, 409);
  }

  let action = input.action;
  // A live post has one version: its file. Saving it is updating it.
  if (action === "save" && wasLive) action = "publish";

  if (action === "publish") {
    meta.draft = false;
    if (wasLive) meta.updated = today;
    // First publish: the post is dated the day it goes live.
    else meta.date = today;
    const blockers = publishBlockers(target, meta, body);
    if (blockers.length) throw new PostError("Not ready to publish yet.", 400, blockers);
    if (meta.radarDigest) {
      const digest = await store.read(`${DIGEST_DIR}/${meta.radarDigest}.json`);
      if (digest) {
        const json = JSON.parse(digest.content) as DigestJson;
        const scored = [...json.items, ...(json.frontier ?? []), ...json.candidates].filter((c) => c.scoredBy === "claude");
        const hits = [...new Set(aiSummaryMatches(body, radarAiText(scored)))];
        if (hits.length) {
          throw new PostError("The body repeats AI-written text from the radar (a summary or an industry angle). Rewrite these parts in your own words.", 400, hits.map((t) => `AI text from: ${t}`));
        }
      }
    }
  } else if (action === "unpublish") {
    meta.draft = true;
  } else {
    meta.draft = true;
  }

  const files: RepoWrite[] = [{ path: postPath(target), content: serializePostFile(meta, body) }];
  if (target !== input.slug) files.push({ path: postPath(input.slug), content: null });

  // Only a change to a draft that was never live leaves the site as it is.
  const deploys = !(action === "save" && !wasLive);
  if (deploys) {
    const verb = action === "publish" ? (wasLive ? "Update" : "Publish") : "Unpublish";
    const images = action === "publish" ? await usedImages(store, meta, body) : [];
    try {
      await store.publish(files, `Blog: ${verb} "${meta.title || target}"`, images);
    } catch (error) {
      throw new PostError(
        "Couldn't reach GitHub, so nothing changed on the site. Your text is safe in the editor; try again in a minute.",
        502,
        [(error as Error).message]
      );
    }
  } else {
    await store.save(files);
  }
  const saved = await store.read(postPath(target));
  return { slug: target, live: !meta.draft, sha: saved?.sha ?? "", deploys };
}

const IMAGE_TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" };
export const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

/**
 * The images a post uses that live in this folder (public/images/blog/...): the hero and
 * any in the body. They go to GitHub with the post when it is published.
 */
export async function usedImages(store: RepoStore, meta: PostMeta, body: string): Promise<string[]> {
  const refs = new Set<string>();
  const pattern = /\/images\/blog\/[a-z0-9-]+\/[A-Za-z0-9._-]+\.(?:jpe?g|png|webp|avif)/g;
  for (const text of [meta.heroImage ?? "", body]) for (const m of text.match(pattern) ?? []) refs.add(`public${m}`);
  const found: string[] = [];
  for (const p of refs) if (await store.readBytes(p)) found.push(p);
  return found;
}

/** A hero or body image, saved to public/images/blog/<slug>/ on this Mac until the post is published. */
export async function uploadImage(store: RepoStore, slug: string, file: File): Promise<string> {
  if (!isValidSlug(slug)) throw new PostError("Unknown post.");
  const ext = IMAGE_TYPES[file.type];
  if (!ext) throw new PostError("Use a JPG, PNG, WebP or AVIF image.");
  if (file.size > MAX_IMAGE_BYTES) throw new PostError("Images can be up to 4 MB. Export a smaller one (2000px wide is plenty).");
  const base =
    file.name
      .replace(/\.[a-z0-9]+$/i, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 50) || "image";
  const name = `${base}-${Date.now().toString(36)}.${ext}`;
  const repoPath = `${IMAGE_DIR}/${slug}/${name}`;
  const bytes = Buffer.from(await file.arrayBuffer()).toString("base64");
  await store.save([{ path: repoPath, content: bytes, encoding: "base64" }]);
  return `/${repoPath.replace(/^public\//, "")}`;
}
