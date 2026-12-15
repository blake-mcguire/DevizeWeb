import "server-only";

import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtemp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

/**
 * Where the radar and the blog editor read and write files: this checkout of the site,
 * on Blake's Mac. There is no GitHub token and no hosted admin. (Blake said on
 * 2026-12-14 that he doesn't want outside API tokens or new services, so everything
 * runs on his Mac with the logins it already has.)
 *
 * save() writes files to the folder and nothing else: drafts, uploaded images and radar
 * digests stay on the Mac until a post is published.
 *
 * publish() puts files on GitHub's main branch with the Mac's own git login (the same
 * one `git push` uses), which starts the Vercel build. It builds the commit on top of
 * GitHub's main in a throwaway index, so it never touches the branch, the staged changes
 * or the other files in this folder: work in progress here is never pushed by accident,
 * and a folder that is behind or on another branch doesn't block publishing.
 */

export type RepoFile = { path: string; content: string; sha: string | null };
export type RepoEntry = { name: string; path: string; type: "file" | "dir" };
/** A file to write: text, or base64 for an image. null deletes the file. */
export type RepoWrite = { path: string; content: string | null; encoding?: "utf-8" | "base64" };

export interface RepoStore {
  read(filePath: string): Promise<RepoFile | null>;
  readBytes(filePath: string): Promise<Buffer | null>;
  list(dir: string): Promise<RepoEntry[]>;
  /** Writes to this folder only. */
  save(files: RepoWrite[]): Promise<void>;
  /** Pushes the files (and the existing files named in alsoInclude) to GitHub's main, then saves them here. */
  publish(files: RepoWrite[], message: string, alsoInclude?: string[]): Promise<{ sha: string; url: string | null }>;
}

const BRANCH = "main";

function run(
  cwd: string,
  args: string[],
  opts: { env?: Record<string, string>; input?: Buffer | string; timeout?: number } = {}
): Promise<string> {
  return new Promise((resolve, reject) => {
    const child = execFile(
      "git",
      args,
      {
        cwd,
        // Never wait on a password prompt: with no login, fail and say so.
        env: { ...process.env, GIT_TERMINAL_PROMPT: "0", ...opts.env },
        timeout: opts.timeout ?? 60_000,
        maxBuffer: 16 * 1024 * 1024,
        encoding: "utf8",
      },
      (error, stdout, stderr) => {
        if (error) {
          const detail = (stderr || error.message).trim().split("\n").filter(Boolean).slice(-2).join(" ");
          reject(new Error(`git ${args[0]}: ${detail}`));
        } else resolve(stdout.trim());
      }
    );
    if (opts.input !== undefined) child.stdin?.end(opts.input);
  });
}

export class LocalStore implements RepoStore {
  private root: string;

  constructor(root: string = process.cwd()) {
    this.root = path.resolve(root);
  }

  private abs(p: string) {
    const full = path.resolve(this.root, p);
    if (!full.startsWith(this.root + path.sep)) throw new Error(`Path outside the site folder: ${p}`);
    return full;
  }

  async read(filePath: string): Promise<RepoFile | null> {
    try {
      const content = await readFile(this.abs(filePath), "utf8");
      // A content hash, so the editor can tell when a file changed under it.
      return { path: filePath, content, sha: createHash("sha1").update(content).digest("hex") };
    } catch {
      return null;
    }
  }

  async readBytes(filePath: string): Promise<Buffer | null> {
    try {
      return await readFile(this.abs(filePath));
    } catch {
      return null;
    }
  }

  async list(dir: string): Promise<RepoEntry[]> {
    try {
      const entries = await readdir(this.abs(dir), { withFileTypes: true });
      return entries
        .filter((e) => e.isFile() || e.isDirectory())
        .map((e) => ({ name: e.name, path: `${dir}/${e.name}`, type: e.isFile() ? ("file" as const) : ("dir" as const) }));
    } catch {
      return [];
    }
  }

  async save(files: RepoWrite[]): Promise<void> {
    for (const f of files) {
      const full = this.abs(f.path);
      if (f.content === null) {
        await rm(full, { force: true });
        continue;
      }
      await mkdir(path.dirname(full), { recursive: true });
      await writeFile(full, f.encoding === "base64" ? Buffer.from(f.content, "base64") : f.content);
    }
  }

  private git(args: string[], opts?: Parameters<typeof run>[2]) {
    return run(this.root, args, opts);
  }

  /** Name and email for the commit: git's own settings, else the ones on Blake's last commit. */
  private async identity(): Promise<Record<string, string>> {
    const get = (key: string) => this.git(["config", "--get", key]).catch(() => "");
    const [name, email] = await Promise.all([get("user.name"), get("user.email")]);
    if (name && email) return {};
    const last = await this.git(["log", "-1", "--format=%an%n%ae", `origin/${BRANCH}`]).catch(() => "");
    const [lastName, lastEmail] = last.split("\n");
    const n = name || lastName;
    const e = email || lastEmail;
    return {
      ...(n ? { GIT_AUTHOR_NAME: n, GIT_COMMITTER_NAME: n } : {}),
      ...(e ? { GIT_AUTHOR_EMAIL: e, GIT_COMMITTER_EMAIL: e } : {}),
    };
  }

  private async commitUrl(sha: string): Promise<string | null> {
    const remote = await this.git(["remote", "get-url", "origin"]).catch(() => "");
    const m = remote.match(/github\.com[:/]([^/]+\/[^/]+?)(?:\.git)?$/);
    return m ? `https://github.com/${m[1]}/commit/${sha}` : null;
  }

  async publish(files: RepoWrite[], message: string, alsoInclude: string[] = []): Promise<{ sha: string; url: string | null }> {
    // Everything that goes up, as bytes. alsoInclude is read from this folder (images).
    const blobs: { path: string; bytes: Buffer | null }[] = files.map((f) => ({
      path: f.path,
      bytes: f.content === null ? null : Buffer.from(f.content, f.encoding === "base64" ? "base64" : "utf8"),
    }));
    for (const p of alsoInclude) {
      if (blobs.some((b) => b.path === p)) continue;
      const bytes = await this.readBytes(p);
      if (bytes) blobs.push({ path: p, bytes });
    }
    for (const b of blobs) this.abs(b.path);

    const env = await this.identity();
    const tmp = await mkdtemp(path.join(os.tmpdir(), "devize-publish-"));
    const indexEnv = { GIT_INDEX_FILE: path.join(tmp, "index") };
    let sha = "";
    try {
      for (let attempt = 0; ; attempt++) {
        await this.git(["fetch", "--quiet", "origin", BRANCH], { timeout: 90_000 });
        const base = await this.git(["rev-parse", `origin/${BRANCH}`]);
        await rm(indexEnv.GIT_INDEX_FILE, { force: true });
        await this.git(["read-tree", base], { env: indexEnv });
        for (const b of blobs) {
          if (b.bytes === null) {
            await this.git(["update-index", "--force-remove", "--", b.path], { env: indexEnv });
            continue;
          }
          const blob = await this.git(["hash-object", "-w", "--stdin"], { input: b.bytes });
          await this.git(["update-index", "--add", "--cacheinfo", `100644,${blob},${b.path}`], { env: indexEnv });
        }
        const tree = await this.git(["write-tree"], { env: indexEnv });
        if (tree === (await this.git(["rev-parse", `${base}^{tree}`]))) {
          sha = base; // Already on GitHub exactly like this: nothing to push.
          break;
        }
        sha = await this.git(["commit-tree", tree, "-p", base, "-m", message], { env });
        try {
          await this.git(["push", "--quiet", "origin", `${sha}:refs/heads/${BRANCH}`], { timeout: 120_000 });
          break;
        } catch (error) {
          // Someone else pushed in between: build again on the new main, twice at most.
          if (attempt >= 2 || !/rejected|non-fast-forward|fetch first/i.test((error as Error).message)) throw error;
        }
      }
    } finally {
      await rm(tmp, { recursive: true, force: true });
    }

    // Now the same files here, staged, so a later `git pull` takes GitHub's copy in
    // without complaint (git refuses to overwrite an untracked file, even an identical one).
    await this.save(files);
    for (const b of blobs) {
      try {
        if (b.bytes !== null) await this.git(["add", "--", b.path]);
        else if (await this.git(["ls-files", "--", b.path])) await this.git(["rm", "--cached", "--quiet", "--", b.path]);
      } catch {
        // Staging is a convenience; the post is already live.
      }
    }
    // Keep origin/main current so the folder knows what is on GitHub.
    await this.git(["fetch", "--quiet", "origin", BRANCH]).catch(() => undefined);
    return { sha, url: await this.commitUrl(sha) };
  }
}

/** The admin runs only under `next dev` on Blake's Mac (src/proxy.ts closes it everywhere else). */
export function getRepoStore(): RepoStore {
  if (process.env.NODE_ENV !== "development") throw new Error("The admin only runs on your Mac (npm run blog).");
  return new LocalStore();
}
