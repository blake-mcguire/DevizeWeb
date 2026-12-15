import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/logo";

/**
 * Blake's admin: the AI News Radar, the blog editor and the industry hubs. It runs only on his Mac under
 * `npm run blog` (src/proxy.ts makes it a 404 everywhere else), is never indexed, has no
 * analytics (src/app/layout.tsx skips GTM here), and none of the marketing site's chrome.
 */
export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Devize admin" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export const dynamic = "force-dynamic";

const NAV = [
  { href: "/admin/radar", label: "AI Radar" },
  { href: "/admin/blog", label: "Blog posts" },
  { href: "/admin/hubs", label: "Industry hubs" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-chrome contents">
      <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-white">
        <div className="mx-auto flex h-16 w-full max-w-[90rem] items-center gap-8 px-5 md:px-8">
          <Link href="/admin/radar" aria-label="Admin home" className="flex items-center gap-3">
            <Logo className="h-8 w-auto" />
            <span className="rounded-full bg-[var(--color-surface-raised)] px-2.5 py-0.5 text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-brand)]">Admin</span>
          </Link>
          <nav aria-label="Admin" className="flex items-center gap-6 text-[0.9375rem] font-semibold">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="text-[var(--color-ink)] hover:text-[var(--color-brand)]">
                {item.label}
              </Link>
            ))}
          </nav>
          <a href="/resources" target="_blank" rel="noopener" className="ml-auto text-sm font-semibold text-[var(--color-ink-soft)] hover:text-[var(--color-brand)]">
            View Resources ↗
          </a>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[90rem] flex-1 px-5 py-8 !text-base md:px-8">
        {children}
      </main>
    </div>
  );
}
