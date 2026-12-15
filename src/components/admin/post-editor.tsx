"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { publishBlockers, seoChecks } from "@/lib/blog/checks";
import { PROMPT_MARK, slugify, type PostMeta, type PostSource } from "@/lib/blog/frontmatter";
import { renderMarkdown } from "@/lib/blog/markdown";
import type { RadarNote } from "@/lib/blog/admin-posts";
import { HUB_INDUSTRIES } from "@/lib/hubs/industries";

/**
 * The blog editor. Blake writes into the ✍ prompts, saves drafts as often as he likes
 * (they stay on his Mac), previews the page, and presses Publish. Publishing pushes the
 * post with draft: false to GitHub with the Mac's git login; Vercel builds the site from
 * that push, and the post is live a minute or two later.
 *
 * Everything on screen is the post file's fields; nothing here writes text for him.
 * The checklist on the right is computed from the same rules the server enforces.
 */

type Initial = { slug: string; sha: string | null; meta: PostMeta; body: string; live: boolean };
type Notice = { kind: "ok" | "error" | "info"; text: string; details?: string[] } | null;

const SITE_HOST = "www.devize.ai";

const field =
  "w-full rounded-md border border-[var(--color-border)] bg-white px-3 py-2 text-[0.9375rem] text-[var(--color-ink)] outline-none transition-shadow focus:border-[var(--color-brand)] focus:ring-2 focus:ring-[var(--color-brand)]/20 disabled:bg-[var(--color-surface-raised)] disabled:text-[var(--color-ink-muted)]";
const labelCls = "mb-1 flex items-baseline justify-between gap-3 text-sm font-bold text-[var(--color-ink)]";

function Counter({ n, min, max }: { n: number; min: number; max: number }) {
  const ok = n >= min && n <= max;
  return <span className={`text-xs font-semibold tabular-nums ${ok ? "text-emerald-700" : "text-[var(--color-ink-muted)]"}`}>{n} / {min}–{max}</span>;
}

/** Shows images that are uploaded but not deployed yet, in the editor only. */
function previewImages(html: string): string {
  return html.replace(/src="(\/images\/blog\/[^"]+)"/g, (_m, p: string) => `src="/api/admin/file?path=${encodeURIComponent(p)}"`);
}

export function PostEditor({ initial, notes = [] }: { initial: Initial; notes?: RadarNote[] }) {
  const router = useRouter();
  const [slug, setSlug] = useState(initial.slug);
  const [newSlug, setNewSlug] = useState(initial.slug);
  const [sha, setSha] = useState(initial.sha);
  const [live, setLive] = useState(initial.live);
  const [meta, setMeta] = useState<PostMeta>(initial.meta);
  const [body, setBody] = useState(initial.body);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState<Notice>(null);
  const [view, setView] = useState<"write" | "split" | "preview">("split");
  const [backup, setBackup] = useState<{ meta: PostMeta; body: string; newSlug: string; at: number } | null>(null);
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const heroInput = useRef<HTMLInputElement>(null);
  const bodyImageInput = useRef<HTMLInputElement>(null);
  const storageKey = `devize-post:${slug}`;

  const change = useCallback((patch: Partial<PostMeta>) => {
    setMeta((m) => ({ ...m, ...patch }));
    setDirty(true);
  }, []);

  // ---- A copy in this browser, so a closed tab or a lost connection never loses writing.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return;
      const saved = JSON.parse(raw);
      // localStorage only exists in the browser, so it can only be read after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved.sha === initial.sha && (saved.body !== initial.body || JSON.stringify(saved.meta) !== JSON.stringify(initial.meta))) setBackup(saved);
      else localStorage.removeItem(storageKey);
    } catch {
      /* a broken copy is simply ignored */
    }
    // Only on first load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!dirty) return;
    const t = setTimeout(() => {
      try {
        localStorage.setItem(storageKey, JSON.stringify({ sha, meta, body, newSlug, at: Date.now() }));
      } catch {
        /* storage full or blocked: nothing to do */
      }
    }, 600);
    return () => clearTimeout(t);
  }, [dirty, meta, body, newSlug, sha, storageKey]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  // ---- Checks, live as he types.
  const blockers = useMemo(() => publishBlockers(newSlug, meta, body), [newSlug, meta, body]);
  const seo = useMemo(() => seoChecks(newSlug, meta, body), [newSlug, meta, body]);
  const prompts = useMemo(() => (body.match(new RegExp(PROMPT_MARK, "g")) ?? []).length, [body]);
  const previewHtml = useMemo(() => (view === "write" ? "" : previewImages(renderMarkdown(body).html)), [body, view]);

  // ---- Saving.
  const save = useCallback(
    async (action: "save" | "publish" | "unpublish") => {
      setBusy(action);
      setNotice(null);
      try {
        const res = await fetch(`/api/admin/posts/${slug}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action, newSlug: newSlug !== slug ? newSlug : undefined, baseSha: sha, meta, body }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          setNotice({ kind: "error", text: data.error || `Error ${res.status}`, details: data.details });
          return;
        }
        localStorage.removeItem(storageKey);
        setSha(data.sha);
        setLive(data.live);
        setDirty(false);
        if (action === "publish") {
          setNotice({
            kind: "ok",
            text: `${live ? "Updated" : "Published"}. Vercel is building the site now; the post is live at ${SITE_HOST}/blog/${data.slug} in about 1 to 2 minutes.`,
          });
        } else if (action === "unpublish") {
          setNotice({ kind: "info", text: "Unpublished. It leaves the site with the next build (1 to 2 minutes) and is a draft again." });
        } else {
          setNotice({ kind: "ok", text: `Draft saved ${new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}. Not on the site.` });
        }
        if (data.slug !== slug) {
          localStorage.removeItem(`devize-post:${data.slug}`);
          setSlug(data.slug);
          router.replace(`/admin/blog/${data.slug}`);
        }
      } catch (e) {
        setNotice({ kind: "error", text: `Couldn't save: ${(e as Error).message}. Your text is kept in this browser.` });
      } finally {
        setBusy(null);
      }
    },
    [slug, newSlug, sha, meta, body, live, router, storageKey]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (live) setNotice({ kind: "info", text: "This post is live: use Update live post to save changes." });
        else if (!busy) save("save");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [live, busy, save]);

  function publish() {
    const where = `${SITE_HOST}/blog/${newSlug}`;
    const q = live ? `Update the live post at ${where}?` : `Publish to ${where}? It goes live on the site in about 1 to 2 minutes.`;
    if (confirm(q)) save("publish");
  }

  // ---- Writing helpers.
  function nextPrompt() {
    const el = bodyRef.current;
    if (!el) return;
    if (view === "preview") setView("split");
    let i = body.indexOf(PROMPT_MARK, el.selectionEnd);
    if (i < 0) i = body.indexOf(PROMPT_MARK);
    if (i < 0) {
      setNotice({ kind: "ok", text: "No ✍ prompts left in the body." });
      return;
    }
    const end = body.indexOf("\n", i);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(i, end < 0 ? body.length : end);
      // Bring the selection into view.
      const line = body.slice(0, i).split("\n").length;
      el.scrollTop = Math.max(0, (line - 4) * 26);
    });
  }

  async function upload(file: File): Promise<string | null> {
    setBusy("upload");
    try {
      const form = new FormData();
      form.set("file", file);
      form.set("slug", slug);
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || `Error ${res.status}`);
      return data.path as string;
    } catch (e) {
      setNotice({ kind: "error", text: `Upload failed: ${(e as Error).message}` });
      return null;
    } finally {
      setBusy(null);
    }
  }

  async function onHero(file: File | undefined) {
    if (!file) return;
    const path = await upload(file);
    if (path) change({ heroImage: path });
  }

  async function onBodyImage(file: File | undefined) {
    if (!file) return;
    const path = await upload(file);
    if (!path) return;
    const el = bodyRef.current;
    const at = el ? el.selectionStart : body.length;
    const snippet = `\n\n![Describe the image](${path})\n\n`;
    setBody(body.slice(0, at) + snippet + body.slice(at));
    setDirty(true);
  }

  function setSources(sources: PostSource[]) {
    change({ sources });
  }

  const titleForSlug = meta.title.replace(PROMPT_MARK, "").trim();

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="min-w-0 space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-[0.06em] ${live ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"}`}>
            {live ? "Live" : "Draft"}
          </span>
          <h1 className="text-[1.5rem] font-extrabold tracking-[-0.025em] text-[var(--color-ink)]">{meta.title || "Untitled"}</h1>
          {dirty && <span className="text-sm text-[var(--color-ink-muted)]">Unsaved changes</span>}
        </div>

        {backup && (
          <div className="flex flex-wrap items-center gap-3 rounded-lg border border-sky-300 bg-sky-50 px-4 py-3 text-sm text-sky-950">
            <span>This browser has unsaved changes to this post from {new Date(backup.at).toLocaleString()}.</span>
            <button
              type="button"
              className="font-bold underline"
              onClick={() => {
                setMeta(backup.meta);
                setBody(backup.body);
                setNewSlug(backup.newSlug);
                setDirty(true);
                setBackup(null);
              }}
            >
              Restore them
            </button>
            <button
              type="button"
              className="underline"
              onClick={() => {
                localStorage.removeItem(storageKey);
                setBackup(null);
              }}
            >
              Discard
            </button>
          </div>
        )}

        {/* ---- The page's fields ---- */}
        <section className="grid grid-cols-1 gap-5 rounded-lg border border-[var(--color-border)] bg-white p-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className={labelCls} htmlFor="title">
              Title (the H1 and the Google headline) <Counter n={meta.title.length} min={20} max={60} />
            </label>
            <input id="title" className={field} value={meta.title} onChange={(e) => change({ title: e.target.value })} />
          </div>

          <div className="md:col-span-2">
            <label className={labelCls} htmlFor="slug">
              URL {live && <span className="text-xs font-normal text-[var(--color-ink-muted)]">A live post keeps its URL.</span>}
            </label>
            <div className="flex items-center gap-2">
              <span className="shrink-0 text-sm text-[var(--color-ink-muted)]">{SITE_HOST}/blog/</span>
              <input
                id="slug"
                className={field}
                value={newSlug}
                disabled={live}
                onChange={(e) => {
                  setNewSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"));
                  setDirty(true);
                }}
              />
              {!live && (
                <button
                  type="button"
                  className="shrink-0 text-sm font-bold text-[var(--color-brand)] hover:underline disabled:opacity-50"
                  disabled={!titleForSlug}
                  onClick={() => {
                    setNewSlug(slugify(titleForSlug));
                    setDirty(true);
                  }}
                >
                  From title
                </button>
              )}
            </div>
          </div>

          <div className="md:col-span-2">
            <label className={labelCls} htmlFor="description">
              Meta description (under the title in Google) <Counter n={meta.description.length} min={120} max={160} />
            </label>
            <textarea id="description" rows={2} className={field} value={meta.description} onChange={(e) => change({ description: e.target.value })} />
          </div>

          <div>
            <label className={labelCls} htmlFor="keyword">
              Main keyword
            </label>
            <input id="keyword" className={field} value={meta.keyword} onChange={(e) => change({ keyword: e.target.value })} />
          </div>
          <div>
            <label className={labelCls} htmlFor="dek">
              Subhead (under the H1)
            </label>
            <input id="dek" className={field} value={meta.dek} onChange={(e) => change({ dek: e.target.value })} />
          </div>

          <fieldset className="md:col-span-2">
            <legend className={labelCls}>Industry hubs (the post lists on each one ticked, and links back to it)</legend>
            <div className="flex flex-wrap gap-x-5 gap-y-1.5">
              {HUB_INDUSTRIES.map((i) => (
                <label key={i.slug} className="flex items-center gap-1.5 text-sm text-[var(--color-ink-soft)]">
                  <input
                    type="checkbox"
                    checked={meta.industries.includes(i.slug)}
                    onChange={(e) => change({ industries: e.target.checked ? [...meta.industries, i.slug] : meta.industries.filter((s) => s !== i.slug) })}
                  />
                  {i.name}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="md:col-span-2">
            <label className={labelCls} htmlFor="tldr">
              TL;DR, one point per line
            </label>
            <textarea
              id="tldr"
              rows={3}
              className={field}
              value={meta.tldr.join("\n")}
              onChange={(e) => change({ tldr: e.target.value.split("\n") })}
              onBlur={() => change({ tldr: meta.tldr.map((l) => l.trim()).filter(Boolean) })}
            />
          </div>

          <div className="md:col-span-2">
            <p className={labelCls}>Hero image (optional, 16:9 looks best)</p>
            <div className="flex flex-wrap items-center gap-4">
              {meta.heroImage && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`/api/admin/file?path=${encodeURIComponent(meta.heroImage)}`} alt="" className="h-20 w-36 rounded object-cover" />
              )}
              <input ref={heroInput} type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="hidden" onChange={(e) => onHero(e.target.files?.[0])} />
              <Button variant="secondary" size="sm" onClick={() => heroInput.current?.click()} disabled={busy === "upload"}>
                {busy === "upload" ? "Uploading…" : meta.heroImage ? "Replace image" : "Upload image"}
              </Button>
              {meta.heroImage && (
                <button type="button" className="text-sm text-[var(--color-ink-muted)] underline" onClick={() => change({ heroImage: "", heroAlt: "" })}>
                  Remove
                </button>
              )}
            </div>
            {meta.heroImage && (
              <input className={`${field} mt-3`} placeholder="Describe the image for screen readers and Google" value={meta.heroAlt} onChange={(e) => change({ heroAlt: e.target.value })} />
            )}
          </div>
        </section>

        {/* ---- The body ---- */}
        <section className="rounded-lg border border-[var(--color-border)] bg-white">
          <div className="flex flex-wrap items-center gap-3 border-b border-[var(--color-border)] px-4 py-2.5">
            <p className="font-bold text-[var(--color-ink)]">Body</p>
            <span className={`text-sm font-semibold ${prompts ? "text-amber-800" : "text-emerald-700"}`}>
              {prompts ? `${prompts} ✍ prompt${prompts === 1 ? "" : "s"} to write` : "All prompts written"}
            </span>
            <button type="button" onClick={nextPrompt} className="rounded-full border border-[var(--color-border)] px-3 py-1 text-sm font-bold text-[var(--color-brand)] hover:border-[var(--color-brand)]">
              Next ✍
            </button>
            <input ref={bodyImageInput} type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="hidden" onChange={(e) => onBodyImage(e.target.files?.[0])} />
            <button type="button" onClick={() => bodyImageInput.current?.click()} className="rounded-full border border-[var(--color-border)] px-3 py-1 text-sm font-semibold text-[var(--color-ink-soft)] hover:border-[var(--color-brand)]">
              Add image
            </button>
            <div className="ml-auto flex overflow-hidden rounded-full border border-[var(--color-border)] text-sm font-semibold">
              {(["write", "split", "preview"] as const).map((v) => (
                <button key={v} type="button" onClick={() => setView(v)} className={`px-3 py-1 capitalize ${view === v ? "bg-[var(--color-panel)] text-white" : "text-[var(--color-ink-soft)]"}`}>
                  {v}
                </button>
              ))}
            </div>
          </div>
          <div className={`grid ${view === "split" ? "lg:grid-cols-2" : "grid-cols-1"}`}>
            {view !== "preview" && (
              <textarea
                ref={bodyRef}
                aria-label="Post body (Markdown)"
                spellCheck
                value={body}
                onChange={(e) => {
                  setBody(e.target.value);
                  setDirty(true);
                }}
                className="min-h-[70vh] w-full resize-y border-0 p-5 font-mono text-[0.9375rem] leading-[1.7] text-[var(--color-ink)] outline-none"
              />
            )}
            {view !== "write" && (
              <div className="max-h-[80vh] min-w-0 overflow-y-auto border-l border-[var(--color-border)] p-6">
                <div className="post-prose" dangerouslySetInnerHTML={{ __html: previewHtml }} />
              </div>
            )}
          </div>
          <details className="border-t border-[var(--color-border)] px-4 py-2.5 text-sm text-[var(--color-ink-soft)]">
            <summary className="cursor-pointer font-semibold">Formatting help</summary>
            <ul className="mt-2 grid gap-1 pb-1 sm:grid-cols-2">
              <li>
                <code>## Heading</code> section (goes in the table of contents)
              </li>
              <li>
                <code>### Heading</code> sub-section
              </li>
              <li>
                <code>**bold**</code>, <code>*italic*</code>, <code>[text](https://link)</code>
              </li>
              <li>
                <code>- item</code> bullet list, <code>1. item</code> numbered list
              </li>
              <li>
                <code>&gt; **Try this week:** …</code> the purple callout box
              </li>
              <li>
                <code>| Step | Before | After | Tool |</code> a table
              </li>
            </ul>
          </details>
        </section>

        {/* ---- Sources and the playbook resource ---- */}
        <section className="grid grid-cols-1 gap-6 rounded-lg border border-[var(--color-border)] bg-white p-5 lg:grid-cols-2">
          <div>
            <p className={labelCls}>Sources (listed under the post and cited in its structured data)</p>
            <ul className="space-y-3">
              {meta.sources.map((s, i) => (
                <li key={i} className="space-y-1.5 rounded-md border border-[var(--color-border)] p-3">
                  <div className="flex gap-2">
                    <input className={field} placeholder="Publisher" value={s.name} onChange={(e) => setSources(meta.sources.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} />
                    <button type="button" aria-label="Remove source" className="px-2 text-[var(--color-ink-muted)] hover:text-red-700" onClick={() => setSources(meta.sources.filter((_, j) => j !== i))}>
                      ✕
                    </button>
                  </div>
                  <input className={field} placeholder="Article title" value={s.title} onChange={(e) => setSources(meta.sources.map((x, j) => (j === i ? { ...x, title: e.target.value } : x)))} />
                  <input className={field} placeholder="https://…" value={s.url} onChange={(e) => setSources(meta.sources.map((x, j) => (j === i ? { ...x, url: e.target.value } : x)))} />
                </li>
              ))}
            </ul>
            <button type="button" className="mt-3 text-sm font-bold text-[var(--color-brand)] hover:underline" onClick={() => setSources([...meta.sources, { name: "", title: "", url: "" }])}>
              + Add a source
            </button>
          </div>
          <div className="space-y-3">
            <p className={labelCls}>From the Devize playbook (the free-resource box)</p>
            <input className={field} placeholder="Resource name" value={meta.playbook.title} onChange={(e) => change({ playbook: { ...meta.playbook, title: e.target.value } })} />
            <input className={field} placeholder="Link to the resource (PDF, Google Doc, page…)" value={meta.playbook.url} onChange={(e) => change({ playbook: { ...meta.playbook, url: e.target.value } })} />
            <input className={field} placeholder="Button label" value={meta.playbook.label} onChange={(e) => change({ playbook: { ...meta.playbook, label: e.target.value } })} />
            <p className="text-xs text-[var(--color-ink-muted)]">Every post also has a &ldquo;Save as PDF&rdquo; button that prints it as a clean handout.</p>
          </div>
        </section>
      </div>

      {/* ---- Actions and checklist ---- */}
      <aside className="xl:sticky xl:top-24 xl:self-start">
        <div className="space-y-5 rounded-lg border border-[var(--color-border)] bg-white p-5">
          <div className="flex flex-col gap-2.5">
            {!live && (
              <Button variant="secondary" onClick={() => save("save")} disabled={Boolean(busy)}>
                {busy === "save" ? "Saving…" : "Save draft"}
              </Button>
            )}
            <Button onClick={publish} disabled={Boolean(busy) || blockers.length > 0} title={blockers.length ? "Finish the checklist first" : undefined}>
              {busy === "publish" ? "Publishing…" : live ? "Update live post" : "Publish"}
            </Button>
            <div className="flex flex-wrap justify-between gap-2 pt-1 text-sm font-semibold">
              <a
                href={`/admin/blog/${slug}/preview`}
                target="_blank"
                rel="noopener"
                className="text-[var(--color-brand)] hover:underline"
                onClick={() => dirty && setNotice({ kind: "info", text: "The preview shows the last saved version. Save first to see your latest changes." })}
              >
                Full-page preview ↗
              </a>
              {live && (
                <a href={`/blog/${slug}`} target="_blank" rel="noopener" className="text-[var(--color-brand)] hover:underline">
                  View live ↗
                </a>
              )}
              {live && (
                <button
                  type="button"
                  className="text-[var(--color-ink-muted)] hover:text-red-700"
                  disabled={Boolean(busy)}
                  onClick={() => confirm("Take this post off the site and make it a draft again?") && save("unpublish")}
                >
                  Unpublish
                </button>
              )}
            </div>
            <p className="text-xs text-[var(--color-ink-muted)]">Drafts save to the repository without touching the site. ⌘S saves a draft.</p>
          </div>

          {notice && (
            <div
              role="status"
              className={`rounded-md px-3 py-2.5 text-sm ${notice.kind === "error" ? "bg-red-50 text-red-900" : notice.kind === "ok" ? "bg-emerald-50 text-emerald-900" : "bg-sky-50 text-sky-950"}`}
            >
              <p className="font-semibold">{notice.text}</p>
              {notice.details && notice.details.length > 0 && (
                <ul className="mt-1 list-disc pl-5">
                  {notice.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <div>
            <p className="text-sm font-bold text-[var(--color-ink)]">Before you can publish</p>
            {blockers.length === 0 ? (
              <p className="mt-1 text-sm text-emerald-700">✓ Ready to publish.</p>
            ) : (
              <ul className="mt-1.5 space-y-1.5 text-sm text-[var(--color-ink-soft)]">
                {blockers.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="text-amber-700">●</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <p className="text-sm font-bold text-[var(--color-ink)]">SEO checklist</p>
            <ul className="mt-1.5 space-y-1 text-sm">
              {seo.map((c) => (
                <li key={c.label} className={`flex gap-2 ${c.ok ? "text-[var(--color-ink-soft)]" : "text-[var(--color-ink)]"}`}>
                  <span className={c.ok ? "text-emerald-600" : "text-[var(--color-ink-muted)]"}>{c.ok ? "✓" : "○"}</span>
                  <span>
                    {c.label}
                    {c.detail && <span className="text-[var(--color-ink-muted)]"> ({c.detail})</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {notes.length > 0 && (
          <details open className="mt-5 rounded-lg border border-[var(--color-border)] bg-white p-5 text-sm">
            <summary className="cursor-pointer font-bold text-[var(--color-ink)]">Radar research (AI-written, not for the post)</summary>
            <p className="mt-1 text-xs text-[var(--color-ink-muted)]">Summaries and industry angles Claude wrote for these stories. Use them as notes: publishing is blocked if the post repeats them.</p>
            {notes.map((n) => (
              <div key={n.title} className="mt-4 border-t border-[var(--color-border)] pt-3">
                <p className="font-bold text-[var(--color-ink)]">{n.title}</p>
                <p className="text-xs text-[var(--color-ink-muted)]">{n.source}</p>
                <p className="mt-1.5 leading-relaxed text-[var(--color-ink-soft)]">{n.summary}</p>
                {n.angles.map((a) => (
                  <p key={a.industry} className="mt-1.5 leading-relaxed text-[var(--color-ink-soft)]">
                    <strong className="text-[var(--color-ink)]">{a.industry}:</strong> {a.idea}
                  </p>
                ))}
              </div>
            ))}
          </details>
        )}
      </aside>
    </div>
  );
}
