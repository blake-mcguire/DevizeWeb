/**
 * Publishing from Blake's Mac (src/lib/repo-store.ts): Publish pushes only the post and
 * its images to the remote's main, built on the remote's main, with the Mac's own git
 * login. It must never push his other local commits or touch his branch, staged work
 * or other files. A bare repository in a temp folder stands in for GitHub.
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { usedImages } from "../src/lib/blog/admin-posts.ts";
import { LocalStore } from "../src/lib/repo-store.ts";

const git = (cwd, ...args) => execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();

function setup() {
  const dir = mkdtempSync(path.join(os.tmpdir(), "publish-"));
  const origin = path.join(dir, "origin.git");
  const work = path.join(dir, "work");
  git(dir, "init", "--quiet", "--bare", "--initial-branch=main", origin);
  git(dir, "clone", "--quiet", origin, work);
  git(work, "config", "user.name", "Test");
  git(work, "config", "user.email", "test@example.com");
  git(work, "checkout", "--quiet", "-B", "main");
  writeFileSync(path.join(work, "README.md"), "site\n");
  git(work, "add", "README.md");
  git(work, "commit", "--quiet", "-m", "init");
  git(work, "push", "--quiet", "origin", "main");
  return { origin, work };
}

test("publish pushes only the post and its images, and leaves local work alone", async () => {
  const { origin, work } = setup();

  // Local work in progress: an unpushed commit and an uncommitted edit.
  writeFileSync(path.join(work, "wip.txt"), "not ready\n");
  git(work, "add", "wip.txt");
  git(work, "commit", "--quiet", "-m", "wip");
  writeFileSync(path.join(work, "README.md"), "site, edited\n");
  // An image saved by the editor, and the old draft file being renamed.
  mkdirSync(path.join(work, "public/images/blog/draft-2026-12-14"), { recursive: true });
  writeFileSync(path.join(work, "public/images/blog/draft-2026-12-14/hero-1.png"), Buffer.from([1, 2, 3]));
  mkdirSync(path.join(work, "content/blog"), { recursive: true });
  writeFileSync(path.join(work, "content/blog/draft-2026-12-14.md"), "draft\n");

  const store = new LocalStore(work);
  const body = "Intro\n\n![Chart](/images/blog/draft-2026-12-14/hero-1.png)\n\n![Gone](/images/blog/draft-2026-12-14/missing-2.png)";
  const images = await usedImages(store, { heroImage: "/images/blog/draft-2026-12-14/hero-1.png" }, body);
  assert.deepEqual(images, ["public/images/blog/draft-2026-12-14/hero-1.png"], "only images that exist here");

  const result = await store.publish(
    [
      { path: "content/blog/my-post.md", content: "---\ntitle: My post\ndraft: false\n---\nHello\n" },
      { path: "content/blog/draft-2026-12-14.md", content: null },
    ],
    'Blog: Publish "My post"',
    images
  );

  // On the remote: init, then the publish commit. No "wip".
  assert.equal(git(origin, "log", "--format=%s", "main"), 'Blog: Publish "My post"\ninit');
  assert.equal(git(origin, "rev-parse", "main"), result.sha);
  assert.deepEqual(git(origin, "ls-tree", "-r", "--name-only", "main").split("\n").sort(), [
    "README.md",
    "content/blog/my-post.md",
    "public/images/blog/draft-2026-12-14/hero-1.png",
  ]);
  assert.equal(git(origin, "show", "main:README.md"), "site", "the uncommitted README edit stayed local");

  // Here: still on the wip commit, edit intact, post written and staged, old draft gone.
  assert.equal(git(work, "log", "-1", "--format=%s"), "wip");
  assert.equal(readFileSync(path.join(work, "README.md"), "utf8"), "site, edited\n");
  assert.match(readFileSync(path.join(work, "content/blog/my-post.md"), "utf8"), /Hello/);
  assert.match(git(work, "diff", "--cached", "--name-only"), /content\/blog\/my-post\.md/);
  assert.throws(() => readFileSync(path.join(work, "content/blog/draft-2026-12-14.md")));

  // Publishing the same thing again changes nothing on the remote.
  const again = await store.publish([{ path: "content/blog/my-post.md", content: "---\ntitle: My post\ndraft: false\n---\nHello\n" }], "Blog: Update", images);
  assert.equal(again.sha, result.sha);
  assert.equal(git(origin, "rev-list", "--count", "main"), "2");
});

test("publish builds on the remote's latest main, even when this folder is behind", async () => {
  const { origin, work } = setup();
  // Someone else pushes (a merged pull request, say) from another clone.
  const other = path.join(path.dirname(work), "other");
  git(path.dirname(work), "clone", "--quiet", origin, other);
  writeFileSync(path.join(other, "page.txt"), "new page\n");
  git(other, "add", "page.txt");
  git(other, "-c", "user.name=O", "-c", "user.email=o@example.com", "commit", "--quiet", "-m", "merged PR");
  git(other, "push", "--quiet", "origin", "main");

  await new LocalStore(work).publish([{ path: "content/blog/a.md", content: "a\n" }], "Blog: Publish a");
  assert.equal(git(origin, "log", "--format=%s", "main"), "Blog: Publish a\nmerged PR\ninit");
  assert.equal(git(origin, "show", "main:page.txt"), "new page");
});

test("a publish that can't reach the remote fails and changes nothing here", async () => {
  const { work } = setup();
  git(work, "remote", "set-url", "origin", path.join(path.dirname(work), "nowhere.git"));
  await assert.rejects(new LocalStore(work).publish([{ path: "content/blog/b.md", content: "b\n" }], "Blog: Publish b"), /git fetch/);
  assert.throws(() => readFileSync(path.join(work, "content/blog/b.md")), "the post isn't marked live locally if it isn't live");
});
