import type { Metadata } from "next";
import Link from "next/link";
import { listAdminHubs } from "@/lib/hubs/admin";
import { hubIndustry, hubPath } from "@/lib/hubs/industries";
import { ideaBlockers } from "@/lib/hubs/model";
import { getRepoStore } from "@/lib/repo-store";

export const metadata: Metadata = { title: "Industry hubs" };
export const dynamic = "force-dynamic";

export default async function AdminHubsPage() {
  const hubs = await listAdminHubs(getRepoStore());

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-brand)]">AI automation by industry</p>
        <h1 className="mt-1 text-[2rem] font-extrabold leading-tight tracking-[-0.03em] text-[var(--color-ink)]">Industry hubs</h1>
        <p className="mt-1 max-w-3xl text-sm text-[var(--color-ink-muted)]">
          Open an industry to write an idea down the moment you have it. Ideas stay private on this Mac until you untick Private. A hub goes on the site once
          it has an intro, a meta description and three ideas ready. Every hub links to its articles and to the Personalized AI Roadmap quiz (/bottleneck).
        </p>
      </div>

      <ul className="divide-y divide-[var(--color-border)] rounded-lg border border-[var(--color-border)] bg-white">
        {hubs.map((h) => {
          const industry = hubIndustry(h.industry)!;
          const ready = h.ideas.filter((i) => !i.meta.draft && !ideaBlockers(i.meta, i.body).length).length;
          const notes = h.ideas.filter((i) => i.meta.draft).length;
          return (
            <li key={h.industry} className="flex flex-wrap items-center gap-x-6 gap-y-2 px-5 py-4">
              <span
                className={`w-16 rounded-full px-2.5 py-0.5 text-center text-xs font-bold uppercase tracking-[0.06em] ${h.live ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"}`}
              >
                {h.live ? "Live" : "Draft"}
              </span>
              <div className="min-w-0 flex-1">
                <Link href={`/admin/hubs/${h.industry}`} className="text-[1.0625rem] font-bold text-[var(--color-ink)] hover:text-[var(--color-brand)]">
                  {industry.name}
                </Link>
                <p className="text-sm text-[var(--color-ink-muted)]">
                  {hubPath(h.industry)} · {ready} on the page · {notes} private note{notes === 1 ? "" : "s"}
                  {!h.live && !h.intro.trim() && " · intro not written"}
                </p>
              </div>
              <div className="flex gap-4 text-sm font-semibold">
                <Link href={`/admin/hubs/${h.industry}`} className="text-[var(--color-brand)] hover:underline">
                  Open
                </Link>
                {h.live && (
                  <a href={hubPath(h.industry)} target="_blank" rel="noopener" className="text-[var(--color-brand)] hover:underline">
                    View live ↗
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
