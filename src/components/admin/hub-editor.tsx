"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { AREAS, areaLabel, hubIndustry, hubPath } from "@/lib/hubs/industries";
import { MIN_PUBLIC_IDEAS, defaultHubTitle, faqBlockers, hubBlockers, hubChecks, ideaBlockers, type FaqItem, type HubMeta, type IdeaMeta } from "@/lib/hubs/model";

/**
 * One industry hub in the admin: a quick box to write an idea down the moment Blake has
 * it, the list of ideas (private notes and the ones on the page), the industry's FAQ
 * (15 Dec 2026), and the page's own fields with a Go live button. Nothing here writes
 * text for him; the grey hints in empty boxes are never saved.
 */

type IdeaRow = { slug: string; sha: string | null; meta: IdeaMeta; body: string };
type Initial = { sha: string | null; live: boolean; meta: HubMeta; intro: string; ideas: IdeaRow[] };
type PostRow = { slug: string; title: string; live: boolean; tagged: boolean };
type Notice = { kind: "ok" | "error"; text: string; details?: string[] } | null;

const field =
  "w-full rounded-md border border-[var(--color-border)] bg-white px-3 py-2 text-[0.9375rem] text-[var(--color-ink)] outline-none transition-shadow focus:border-[var(--color-brand)] focus:ring-2 focus:ring-[var(--color-brand)]/20";
const labelCls = "mb-1 flex items-baseline justify-between gap-3 text-sm font-bold text-[var(--color-ink)]";

const EMPTY_IDEA: IdeaMeta = { title: "", date: "", updated: "", draft: true, areas: [], post: "" };

export function HubEditor({ industry, initial, posts }: { industry: string; initial: Initial; posts: PostRow[] }) {
  const router = useRouter();
  const info = hubIndustry(industry)!;
  const [meta, setMeta] = useState<HubMeta>(initial.meta);
  const [intro, setIntro] = useState(initial.intro);
  const [editing, setEditing] = useState<IdeaRow | null>(null);
  const [idea, setIdea] = useState<IdeaMeta>(EMPTY_IDEA);
  const [ideaBody, setIdeaBody] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState<Notice>(null);

  const ready = initial.ideas.filter((i) => !i.meta.draft && !ideaBlockers(i.meta, i.body).length);
  const blockers = hubBlockers(meta, intro, ready.length);
  const checks = hubChecks({ industry, meta });
  const ideaProblems = useMemo(() => ideaBlockers(idea, ideaBody), [idea, ideaBody]);
  const faqProblems = faqBlockers(meta.faq);

  const setFaq = (update: (faq: FaqItem[]) => FaqItem[]) => setMeta((m) => ({ ...m, faq: update(m.faq) }));
  const editFaq = (i: number, patch: Partial<FaqItem>) => setFaq((faq) => faq.map((f, n) => (n === i ? { ...f, ...patch } : f)));
  const moveFaq = (i: number, by: -1 | 1) =>
    setFaq((faq) => {
      const next = [...faq];
      const [row] = next.splice(i, 1);
      next.splice(i + by, 0, row);
      return next;
    });

  async function call(method: "PUT" | "DELETE", body?: unknown, query = ""): Promise<Record<string, unknown> | null> {
    const res = await fetch(`/api/admin/hubs/${industry}${query}`, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
    const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    if (!res.ok || !json.ok) {
      setNotice({ kind: "error", text: String(json.error ?? `Failed (${res.status}).`), details: Array.isArray(json.details) ? json.details.map(String) : undefined });
      return null;
    }
    return json;
  }

  function resetIdea() {
    setEditing(null);
    setIdea(EMPTY_IDEA);
    setIdeaBody("");
  }

  function edit(row: IdeaRow) {
    setEditing(row);
    setIdea(row.meta);
    setIdeaBody(row.body);
    setNotice(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function saveIdea() {
    setBusy("idea");
    setNotice(null);
    const json = await call("PUT", { kind: "idea", slug: editing?.slug ?? "", baseSha: editing?.sha ?? null, meta: idea, body: ideaBody });
    setBusy(null);
    if (!json) return;
    setNotice({
      kind: "ok",
      text: json.deploys
        ? "Saved and sent to the site. It shows on the hub in a minute or two."
        : idea.draft
          ? "Saved as a private note on this Mac."
          : "Saved. It goes on the page when the hub goes live.",
    });
    resetIdea();
    router.refresh();
  }

  async function removeIdea() {
    if (!editing || !window.confirm(`Delete "${editing.meta.title || editing.slug}"? ${!editing.meta.draft && initial.live ? "It comes off the live page too." : ""}`)) return;
    setBusy("delete");
    const json = await call("DELETE", undefined, `?idea=${encodeURIComponent(editing.slug)}`);
    setBusy(null);
    if (!json) return;
    setNotice({ kind: "ok", text: json.deploys ? "Deleted, and taken off the site." : "Deleted." });
    resetIdea();
    router.refresh();
  }

  async function saveHub(action: "save" | "publish" | "unpublish") {
    if (action === "unpublish" && !window.confirm("Take this hub off the site? Its ideas stay saved.")) return;
    setBusy(action);
    setNotice(null);
    const json = await call("PUT", { kind: "hub", action, baseSha: initial.sha, meta, intro });
    setBusy(null);
    if (!json) return;
    setNotice({
      kind: "ok",
      text:
        action === "publish"
          ? `Sent to the site. ${hubPath(industry)} is live in a minute or two.`
          : action === "unpublish"
            ? "Taken off the site."
            : initial.live
              ? "Saved and sent to the site."
              : "Saved on this Mac.",
    });
    router.refresh();
  }

  const toggleArea = (id: (typeof AREAS)[number]["id"]) =>
    setIdea((m) => ({ ...m, areas: m.areas.includes(id) ? m.areas.filter((a) => a !== id) : [...m.areas, id] }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link href="/admin/hubs" className="text-sm font-semibold text-[var(--color-brand)] hover:underline">
            ← All hubs
          </Link>
          <h1 className="mt-1 text-[2rem] font-extrabold leading-tight tracking-[-0.03em] text-[var(--color-ink)]">{info.name}</h1>
          <p className="text-sm text-[var(--color-ink-muted)]">
            {hubPath(industry)} ·{" "}
            <span className={initial.live ? "font-bold text-emerald-700" : "font-bold text-amber-800"}>{initial.live ? "Live" : "Draft, not on the site"}</span> ·{" "}
            <a href={hubPath(industry)} target="_blank" rel="noopener" className="text-[var(--color-brand)] hover:underline">
              {initial.live ? "View live ↗" : "Preview on this Mac ↗"}
            </a>
          </p>
        </div>
      </div>

      {notice && (
        <div className={`rounded-lg border p-4 text-sm ${notice.kind === "ok" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-red-200 bg-red-50 text-red-900"}`}>
          <p className="font-semibold">{notice.text}</p>
          {notice.details?.length ? (
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {notice.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          ) : null}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_26rem]">
        <div className="space-y-6">
          <section className="rounded-lg border border-[var(--color-border)] bg-white p-5">
            <h2 className="text-lg font-extrabold text-[var(--color-ink)]">{editing ? `Editing: ${editing.meta.title || editing.slug}` : "Write an idea down"}</h2>
            <div className="mt-4 space-y-4">
              <div>
                <label className={labelCls} htmlFor="idea-title">
                  Title
                </label>
                <input
                  id="idea-title"
                  className={field}
                  value={idea.title}
                  placeholder="e.g. Automating claims follow-up for dental offices"
                  onChange={(e) => setIdea((m) => ({ ...m, title: e.target.value }))}
                />
              </div>
              <div>
                <label className={labelCls} htmlFor="idea-body">
                  The idea <span className="font-normal text-[var(--color-ink-muted)]">Markdown works</span>
                </label>
                <textarea
                  id="idea-body"
                  rows={9}
                  className={`${field} font-mono text-sm leading-relaxed`}
                  value={ideaBody}
                  placeholder={"The problem: what eats their time today.\nWhat the automation does, step by step.\nWhat it plugs into (their software).\nWhat changes for the owner and staff."}
                  onChange={(e) => setIdeaBody(e.target.value)}
                />
              </div>
              <fieldset>
                <legend className={labelCls}>What it fixes (optional, shown under the title on the page)</legend>
                <div className="grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
                  {AREAS.map((a) => (
                    <label key={a.id} className="flex items-start gap-2 text-sm text-[var(--color-ink-soft)]">
                      <input type="checkbox" className="mt-1" checked={idea.areas.includes(a.id)} onChange={() => toggleArea(a.id)} />
                      {a.label}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div>
                <label className={labelCls} htmlFor="idea-post">
                  Article on this idea (optional)
                </label>
                <select id="idea-post" className={field} value={idea.post} onChange={(e) => setIdea((m) => ({ ...m, post: e.target.value }))}>
                  <option value="">None yet</option>
                  {posts.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.title}
                      {p.live ? "" : " (draft)"}
                    </option>
                  ))}
                </select>
              </div>
              <label className="flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)]">
                <input type="checkbox" checked={idea.draft} onChange={(e) => setIdea((m) => ({ ...m, draft: e.target.checked }))} />
                Private (a note for you; untick to show it on the hub)
              </label>
              {!idea.draft && ideaProblems.length > 0 && (
                <ul className="list-disc space-y-1 pl-5 text-sm text-amber-900">
                  {ideaProblems.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
              <div className="flex flex-wrap gap-3">
                <Button onClick={saveIdea} disabled={Boolean(busy) || ideaProblems.length > 0}>
                  {busy === "idea" ? "Saving..." : idea.draft ? "Save note" : initial.live ? "Save and show on the hub" : "Save"}
                </Button>
                {editing && (
                  <>
                    <Button variant="secondary" onClick={resetIdea} disabled={Boolean(busy)}>
                      Cancel
                    </Button>
                    <button type="button" onClick={removeIdea} disabled={Boolean(busy)} className="ml-auto text-sm font-semibold text-red-700 hover:underline">
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          </section>

          <section className="rounded-lg border border-[var(--color-border)] bg-white">
            <h2 className="border-b border-[var(--color-border)] px-5 py-3 text-lg font-extrabold text-[var(--color-ink)]">
              Ideas ({initial.ideas.length}) · {ready.length} ready for the page
            </h2>
            {initial.ideas.length === 0 ? (
              <p className="px-5 py-4 text-sm text-[var(--color-ink-muted)]">Nothing yet. The first one you write shows here.</p>
            ) : (
              <ul className="divide-y divide-[var(--color-border)]">
                {initial.ideas.map((row) => {
                  const notReady = !row.meta.draft && ideaBlockers(row.meta, row.body).length > 0;
                  return (
                    <li key={row.slug} className="flex flex-wrap items-start gap-x-4 gap-y-1 px-5 py-3">
                      <span
                        className={`mt-0.5 rounded-full px-2 py-0.5 text-[0.6875rem] font-bold uppercase tracking-[0.06em] ${
                          row.meta.draft ? "bg-slate-100 text-slate-700" : notReady ? "bg-amber-100 text-amber-900" : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
                        {row.meta.draft ? "Private" : notReady ? "Not ready" : "On the page"}
                      </span>
                      <div className="min-w-0 flex-1">
                        <button type="button" onClick={() => edit(row)} className="text-left font-bold text-[var(--color-ink)] hover:text-[var(--color-brand)]">
                          {row.meta.title || row.body.slice(0, 80) || row.slug}
                        </button>
                        <p className="text-xs text-[var(--color-ink-muted)]">
                          {row.meta.date}
                          {row.meta.areas.length ? ` · ${row.meta.areas.map(areaLabel).join(", ")}` : ""}
                        </p>
                      </div>
                      <button type="button" onClick={() => edit(row)} className="text-sm font-semibold text-[var(--color-brand)] hover:underline">
                        Edit
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section className="rounded-lg border border-[var(--color-border)] bg-white p-5">
            <h2 className="text-lg font-extrabold text-[var(--color-ink)]">FAQ ({meta.faq.length})</h2>
            <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
              Questions and answers for this industry, shown near the bottom of the hub. The industry pages, the Industries page and the blog link to them. They save with the page
              {initial.live ? ", so saving updates the live site." : "."}
            </p>
            {meta.faq.length > 0 && (
              <ol className="mt-4 space-y-4">
                {meta.faq.map((f, i) => (
                  <li key={i} className="space-y-3 rounded-md border border-[var(--color-border)] p-4">
                    <div>
                      <label className={labelCls} htmlFor={`faq-q-${i}`}>
                        Question {i + 1}
                      </label>
                      <input
                        id={`faq-q-${i}`}
                        className={field}
                        value={f.question}
                        placeholder="A question an owner asks before they get in touch"
                        onChange={(e) => editFaq(i, { question: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className={labelCls} htmlFor={`faq-a-${i}`}>
                        Answer <span className="font-normal text-[var(--color-ink-muted)]">Markdown works</span>
                      </label>
                      <textarea
                        id={`faq-a-${i}`}
                        rows={4}
                        className={`${field} text-sm leading-relaxed`}
                        value={f.answer}
                        placeholder="Your answer, in your words."
                        onChange={(e) => editFaq(i, { answer: e.target.value })}
                      />
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm font-semibold">
                      <button type="button" onClick={() => moveFaq(i, -1)} disabled={i === 0} className="text-[var(--color-brand)] hover:underline disabled:text-[var(--color-ink-muted)] disabled:no-underline">
                        Move up
                      </button>
                      <button
                        type="button"
                        onClick={() => moveFaq(i, 1)}
                        disabled={i === meta.faq.length - 1}
                        className="text-[var(--color-brand)] hover:underline disabled:text-[var(--color-ink-muted)] disabled:no-underline"
                      >
                        Move down
                      </button>
                      <button type="button" onClick={() => setFaq((faq) => faq.filter((_, n) => n !== i))} className="ml-auto text-red-700 hover:underline">
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ol>
            )}
            {faqProblems.length > 0 && (
              <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-amber-900">
                {faqProblems.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
            <div className="mt-4 flex flex-wrap gap-3">
              <Button variant="secondary" onClick={() => setFaq((faq) => [...faq, { question: "", answer: "" }])} disabled={Boolean(busy)}>
                Add a question
              </Button>
              <Button onClick={() => saveHub("save")} disabled={Boolean(busy) || (initial.live && blockers.length > 0)}>
                {busy === "save" ? "Saving..." : initial.live ? "Save and update the live page" : "Save the FAQ"}
              </Button>
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="rounded-lg border border-[var(--color-border)] bg-white p-5">
            <h2 className="text-lg font-extrabold text-[var(--color-ink)]">The page</h2>
            <div className="mt-4 space-y-4">
              <div>
                <label className={labelCls} htmlFor="hub-title">
                  Title <span className="font-normal text-[var(--color-ink-muted)]">{(meta.title || defaultHubTitle(industry)).length}</span>
                </label>
                <input id="hub-title" className={field} value={meta.title} placeholder={defaultHubTitle(industry)} onChange={(e) => setMeta((m) => ({ ...m, title: e.target.value }))} />
              </div>
              <div>
                <label className={labelCls} htmlFor="hub-description">
                  Meta description <span className="font-normal text-[var(--color-ink-muted)]">{meta.description.length} / 120 to 160</span>
                </label>
                <textarea
                  id="hub-description"
                  rows={3}
                  className={field}
                  value={meta.description}
                  placeholder="What Google shows under the title: who the page is for and what they'll find."
                  onChange={(e) => setMeta((m) => ({ ...m, description: e.target.value }))}
                />
              </div>
              <div>
                <label className={labelCls} htmlFor="hub-intro">
                  Intro <span className="font-normal text-[var(--color-ink-muted)]">Markdown works</span>
                </label>
                <textarea
                  id="hub-intro"
                  rows={8}
                  className={`${field} text-sm leading-relaxed`}
                  value={intro}
                  placeholder={`Who this is for, in your words: the ${info.audience} you work with, where their week goes, and what you look at first.`}
                  onChange={(e) => setIntro(e.target.value)}
                />
              </div>

              <ul className="space-y-1.5 text-sm">
                {blockers.map((b) => (
                  <li key={b} className="flex gap-2 text-amber-900">
                    <span aria-hidden="true">○</span>
                    {b}
                  </li>
                ))}
                {blockers.length === 0 && (
                  <li className="flex gap-2 text-emerald-800">
                    <span aria-hidden="true">●</span>
                    Ready to go live ({ready.length} ideas, {MIN_PUBLIC_IDEAS} needed)
                  </li>
                )}
                {checks.map((c) => (
                  <li key={c.label} className={`flex gap-2 ${c.ok ? "text-emerald-800" : "text-[var(--color-ink-muted)]"}`}>
                    <span aria-hidden="true">{c.ok ? "●" : "○"}</span>
                    {c.label} ({c.detail})
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3">
                {!initial.live && (
                  <Button variant="secondary" onClick={() => saveHub("save")} disabled={Boolean(busy)}>
                    {busy === "save" ? "Saving..." : "Save draft"}
                  </Button>
                )}
                <Button onClick={() => saveHub("publish")} disabled={Boolean(busy) || blockers.length > 0}>
                  {busy === "publish" ? "Sending..." : initial.live ? "Update the live page" : "Go live"}
                </Button>
                {initial.live && (
                  <button type="button" onClick={() => saveHub("unpublish")} disabled={Boolean(busy)} className="text-sm font-semibold text-red-700 hover:underline">
                    Take off the site
                  </button>
                )}
              </div>
            </div>
          </section>

          <section className="rounded-lg border border-[var(--color-border)] bg-white p-5 text-sm">
            <h2 className="text-base font-extrabold text-[var(--color-ink)]">Articles on this hub</h2>
            <p className="mt-1 text-[var(--color-ink-muted)]">Tag a post with {info.name} in the blog editor and it lists here and on the hub (once both are live).</p>
            <ul className="mt-3 space-y-1">
              {posts.filter((p) => p.tagged).length === 0 && <li className="text-[var(--color-ink-muted)]">None tagged yet.</li>}
              {posts
                .filter((p) => p.tagged)
                .map((p) => (
                  <li key={p.slug}>
                    <a href={`/admin/blog/${p.slug}`} className="font-semibold text-[var(--color-brand)] hover:underline">
                      {p.title}
                    </a>
                    {p.live ? "" : " (draft)"}
                  </li>
                ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
