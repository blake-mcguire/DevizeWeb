import "server-only";

import { todayCentral } from "@/lib/blog/format";
import { isValidSlug, slugify } from "@/lib/blog/frontmatter";
import type { RepoStore, RepoWrite } from "@/lib/repo-store";
import { HUB_INDUSTRIES, hubIndustry, hubPath } from "./industries";
import {
  hubBlockers,
  hubFilePath,
  ideaBlockers,
  ideaDir,
  ideaFilePath,
  normalizeHubMeta,
  normalizeIdeaMeta,
  parseHubFile,
  parseIdeaFile,
  serializeHubFile,
  serializeIdeaFile,
  type Hub,
  type Idea,
} from "./model";

/**
 * What the admin does to hub files, through the repository store (the same one the blog
 * editor uses). Writing an idea down saves it on this Mac. Only what the site shows goes
 * to GitHub, and pushing it starts the Vercel build:
 *
 *   - publishing a hub pushes hub.md and every idea marked for the page;
 *   - while a hub is live, saving an idea that is (or was) on the page pushes that idea;
 *   - private notes stay on the Mac.
 */

export class HubError extends Error {
  status: number;
  details: string[];
  constructor(message: string, status = 400, details: string[] = []) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export type AdminIdea = Idea & { sha: string | null };
export type AdminHub = Hub & { sha: string | null; exists: boolean; live: boolean; ideas: AdminIdea[] };

function known(industry: string): void {
  if (!hubIndustry(industry)) throw new HubError("Unknown industry.", 404);
}

async function readIdeas(store: RepoStore, industry: string): Promise<AdminIdea[]> {
  const entries = await store.list(ideaDir(industry));
  const ideas = await Promise.all(
    entries
      .filter((e) => e.type === "file" && e.name.endsWith(".md") && !e.name.startsWith("_"))
      .map(async (e) => {
        const slug = e.name.slice(0, -3);
        const file = await store.read(ideaFilePath(industry, slug));
        return file ? { ...parseIdeaFile(industry, slug, file.content), sha: file.sha } : null;
      })
  );
  return ideas.filter((i): i is AdminIdea => Boolean(i)).sort((a, b) => b.meta.date.localeCompare(a.meta.date) || a.slug.localeCompare(b.slug));
}

export async function readAdminHub(store: RepoStore, industry: string): Promise<AdminHub> {
  known(industry);
  const file = await store.read(hubFilePath(industry));
  const hub = file ? parseHubFile(industry, file.content) : { industry, meta: normalizeHubMeta({}), intro: "" };
  return { ...hub, sha: file?.sha ?? null, exists: Boolean(file), live: Boolean(file) && !hub.meta.draft, ideas: await readIdeas(store, industry) };
}

export async function listAdminHubs(store: RepoStore): Promise<AdminHub[]> {
  return Promise.all(HUB_INDUSTRIES.map((i) => readAdminHub(store, i.slug)));
}

/** Ideas that the page would show: marked for it, and complete enough to be. */
function publicIdeas(ideas: AdminIdea[]): AdminIdea[] {
  return ideas.filter((i) => !i.meta.draft && !ideaBlockers(i.meta, i.body).length);
}

async function push(store: RepoStore, files: RepoWrite[], message: string): Promise<void> {
  try {
    await store.publish(files, message);
  } catch (error) {
    throw new HubError("Couldn't reach GitHub, so nothing changed on the site. Your text is safe in the editor; try again in a minute.", 502, [
      (error as Error).message,
    ]);
  }
}

export type HubSaveInput = {
  industry: string;
  action: "save" | "publish" | "unpublish";
  baseSha?: string | null;
  meta: Record<string, unknown>;
  intro: string;
};

export async function saveHub(store: RepoStore, input: HubSaveInput): Promise<{ live: boolean; deploys: boolean }> {
  const current = await readAdminHub(store, input.industry);
  if (input.baseSha !== undefined && input.baseSha !== current.sha && current.exists) {
    throw new HubError("This hub changed since you opened it (in another tab). Reload to get the latest version, then make your change again.", 409);
  }
  const meta = normalizeHubMeta(input.meta);
  const intro = String(input.intro ?? "").replace(/\r\n?/g, "\n");
  const today = todayCentral();
  meta.date = current.meta.date;
  meta.updated = current.meta.updated;

  let action = input.action;
  // A live page has one version: its file. Saving it is updating it.
  if (action === "save" && current.live) action = "publish";

  const path = hubFilePath(input.industry);
  if (action === "publish") {
    const ready = publicIdeas(current.ideas);
    const blockers = hubBlockers(meta, intro, ready.length);
    if (blockers.length) throw new HubError("Not ready to go live yet.", 400, blockers);
    if (current.live) meta.updated = today;
    else meta.date = today;
    meta.draft = false;
    const files: RepoWrite[] = [
      { path, content: serializeHubFile(meta, intro) },
      ...ready.map((i) => ({ path: ideaFilePath(i.industry, i.slug), content: serializeIdeaFile(i.meta, i.body) })),
    ];
    await push(store, files, `Hubs: ${current.live ? "Update" : "Publish"} ${hubPath(input.industry)}`);
    return { live: true, deploys: true };
  }
  meta.draft = true;
  const file = [{ path, content: serializeHubFile(meta, intro) }];
  if (action === "unpublish" && current.live) {
    await push(store, file, `Hubs: Unpublish ${hubPath(input.industry)}`);
    return { live: false, deploys: true };
  }
  await store.save(file);
  return { live: false, deploys: false };
}

export type IdeaSaveInput = {
  industry: string;
  /** Empty for a new idea. */
  slug?: string;
  baseSha?: string | null;
  meta: Record<string, unknown>;
  body: string;
};

async function freeIdeaSlug(store: RepoStore, industry: string, base: string): Promise<string> {
  const root = base || `idea-${todayCentral()}`;
  for (let n = 1; n < 100; n++) {
    const slug = (n === 1 ? root : `${root}-${n}`).slice(0, 80);
    if (!(await store.read(ideaFilePath(industry, slug)))) return slug;
  }
  throw new HubError("Too many ideas with the same title. Rename this one.");
}

export async function saveIdea(store: RepoStore, input: IdeaSaveInput): Promise<{ slug: string; deploys: boolean; sha: string }> {
  const hub = await readAdminHub(store, input.industry);
  const meta = normalizeIdeaMeta(input.meta);
  const body = String(input.body ?? "").replace(/\r\n?/g, "\n");
  const today = todayCentral();

  let slug = input.slug?.trim() ?? "";
  let wasPublic = false;
  if (slug) {
    if (!isValidSlug(slug)) throw new HubError("Unknown idea.", 404);
    const existing = hub.ideas.find((i) => i.slug === slug);
    if (!existing) throw new HubError("This idea no longer exists.", 404);
    if (input.baseSha && existing.sha && input.baseSha !== existing.sha) {
      throw new HubError("This idea changed since you opened it. Reload to get the latest version, then make your change again.", 409);
    }
    wasPublic = !existing.meta.draft;
    meta.date = existing.meta.date || today;
    meta.updated = today;
  } else {
    const words = meta.title || body.split(/\s+/).slice(0, 8).join(" ");
    slug = await freeIdeaSlug(store, input.industry, slugify(words));
    meta.date = today;
    meta.updated = "";
  }

  const blockers = ideaBlockers(meta, body);
  if (blockers.length) throw new HubError(meta.draft ? "Nothing to save yet." : "Not ready for the page yet. Keep it private, or finish it:", 400, blockers);

  const file = [{ path: ideaFilePath(input.industry, slug), content: serializeIdeaFile(meta, body) }];
  const deploys = hub.live && (!meta.draft || wasPublic);
  if (deploys) await push(store, file, `Hubs: ${meta.draft ? "Hide" : wasPublic ? "Update" : "Add"} idea "${meta.title || slug}" on ${hubPath(input.industry)}`);
  else await store.save(file);
  const saved = await store.read(ideaFilePath(input.industry, slug));
  return { slug, deploys, sha: saved?.sha ?? "" };
}

export async function deleteIdea(store: RepoStore, industry: string, slug: string): Promise<{ deploys: boolean }> {
  const hub = await readAdminHub(store, industry);
  const idea = hub.ideas.find((i) => i.slug === slug);
  if (!idea) throw new HubError("This idea no longer exists.", 404);
  const file = [{ path: ideaFilePath(industry, slug), content: null }];
  const deploys = hub.live && !idea.meta.draft;
  if (deploys) await push(store, file, `Hubs: Remove idea "${idea.meta.title || slug}" from ${hubPath(industry)}`);
  else await store.save(file);
  return { deploys };
}
