import Link from "next/link";
import Logo from "@/components/logo";
import { MobileNav } from "@/components/mobile-nav";
import { NavMenu } from "@/components/site-nav";
import { Button } from "@/components/ui/button";
import { getPosts } from "@/lib/blog/posts";
import { getHubs } from "@/lib/hubs/content";
import { INDUSTRIES } from "@/lib/industries";
import { EMAIL, QUIZ, WHAT_WE_DO_LINKS } from "@/lib/offer-copy";
import { RESOURCES } from "@/lib/site";

const BASE_MENUS = [
  // 30 Nov 2026 (Blake): one engagement, not a list of services, so the menu points into What
  // We Do. The seven /services/ pages still exist, unlisted.
  {
    label: "What We Do",
    href: "/what-we-do",
    allLabel: "All of What We Do",
    items: WHAT_WE_DO_LINKS,
  },
  {
    label: "Industries",
    href: "/industries",
    allLabel: "All industries",
    items: INDUSTRIES.map((i) => ({
      href: `/industries/${i.slug}`,
      label: i.name,
    })),
  },
];

// 15 Dec 2026 (Blake): no "AI Automation" menu, "This should simply be the resources tab". The
// hubs and the posts are both on Resources, and the link shows once either has something to
// show (under next dev, once a hub has a file), so the menu never leads to an empty page.
function navLinks() {
  const hasResources = getPosts().length > 0 || getHubs().length > 0;
  return [...(hasResources ? [{ href: RESOURCES.path, label: RESOURCES.name }] : []), { href: "/about", label: "About" }];
}

// The form lives in one place: the last section of the home page.
const CTA = { href: QUIZ.href, label: QUIZ.short };

export default function SiteHeader() {
  const LINKS = navLinks();
  const MENUS = BASE_MENUS;
  return (
    <>
      {/* Thin bar first, so the white nav under it can stay stuck to the top on scroll. */}
      <div className="bg-[var(--color-navy)] text-white print:hidden">
        <div className="mx-auto flex h-9 w-full max-w-[76rem] items-center justify-between gap-4 px-5 text-[0.8125rem] md:px-6">
          <p className="text-white/80">Willis, Texas</p>
          <a
            href={`mailto:${EMAIL}`}
            className="font-medium hover:underline hover:underline-offset-4"
          >
            {EMAIL}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-white print:hidden">
        <div className="mx-auto flex h-[4.25rem] w-full max-w-[76rem] items-center justify-between gap-6 px-5 md:px-6 lg:h-20">
          <Link href="/" aria-label="Devize home" className="flex items-center">
            <Logo className="h-9 w-auto lg:h-11" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-6 whitespace-nowrap xl:gap-9">
              {MENUS.map((m) => (
                <NavMenu key={m.href} {...m} />
              ))}
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-brand)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            {/* native: a plain <a>. On the home page a next/link to /#contact scrolls only the
                first time, because a second click finds the address already there and does
                nothing. The browser's own anchor scrolls every time. */}
            <Button
              href={CTA.href}
              native
              size="sm"
              className="max-[367px]:!hidden lg:h-12 lg:px-6 lg:text-base"
            >
              {/* 1 Dec 2026: the full name is too long for a phone's header, so phones get the short one.
                  14 Dec 2026: the same between the desktop menu's arrival (lg) and xl, where the
                  AI Automation menu and Blog link leave no room for it. */}
              <span className="sm:max-lg:hidden xl:hidden">{QUIZ.phone}</span>
              <span className="max-sm:hidden lg:max-xl:hidden">{CTA.label}</span>
            </Button>
            <MobileNav menus={MENUS} links={LINKS} cta={CTA} />
          </div>
        </div>
      </header>
    </>
  );
}
