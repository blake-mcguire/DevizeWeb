import Link from "next/link";
import { SPRINT_PATH } from "@/components/header-cta";
import Logo from "@/components/logo";
import { NotOnPath } from "@/components/not-on-path";
import { getPosts } from "@/lib/blog/posts";
import { getHubs } from "@/lib/hubs/content";
import { INDUSTRIES } from "@/lib/industries";
import {
  EMAIL,
  FINE_PRINT,
  OFFER,
  TAGLINE,
  WHAT_WE_DO_LINKS,
} from "@/lib/offer-copy";
import { RESOURCES } from "@/lib/site";

// A function, so the Blog link is decided each time the footer renders (at build).
function footerNav() {
  return [
    {
      heading: "What we do",
      // 30 Nov 2026: the same links as the header's menu; the service pages are unlisted.
      links: WHAT_WE_DO_LINKS,
    },
    {
      heading: "Industries",
      links: [
        ...INDUSTRIES.map((i) => ({
          href: `/industries/${i.slug}`,
          label: i.name,
        })),
        { href: "/industries", label: "All industries" },
      ],
    },
    {
      heading: "Devize",
      links: [
        { href: "/about", label: "About" },
        // Resources (15 Dec 2026, in place of the Blog link), once it has a post or a guide.
        ...(getPosts().length || getHubs().length ? [{ href: RESOURCES.path, label: RESOURCES.name }] : []),
        // 1 Dec 2026 (Blake): the Sample Audit (the Google listing and map audit) is unlisted: live at
        // /sample-audit for anyone sent there, but linked from nowhere on the site and out of the
        // sitemap, like the /services/ pages. It sells a different thing from the rest of the site.
        { href: OFFER.href, label: OFFER.cta },
      ],
    },
    {
      heading: "Legal",
      links: [
        { href: "/terms", label: "Service Terms" },
        { href: "/privacy", label: "Privacy Policy" },
        { href: "/sms-terms", label: "SMS Terms" },
        // 1 Dec 2026 (Blake): Google's advertiser guide left the footer with the ad-fee lines; it
        // prints with them on the unlisted ads and listing pages (AdsFinePrint in page-parts.tsx).
        // TODO(Blake): which Vecteezy licence is public/hero-bg.jpg under? It's on every hero but the home page's.
        // The licence PDF that came with a sibling Vecteezy file says a Free License download
        // must credit "Vecteezy.com", with a link where possible, unless you have Pro. If Free,
        // add { href: "https://www.vecteezy.com", label: "Images: Vecteezy.com" } here.
      ],
    },
  ];
}

export default function SiteFooter() {
  return (
    <footer className="on-navy relative z-10 bg-[var(--color-navy)] print:hidden">
      <div className="mx-auto grid w-full max-w-[76rem] grid-cols-1 gap-10 px-5 py-16 sm:grid-cols-2 md:px-6 lg:grid-cols-[1.35fr_1.25fr_1fr_0.8fr] lg:[&:has(>:nth-child(5))]:grid-cols-[1.35fr_1.25fr_1fr_0.8fr_1fr]">
        <div className="max-w-xs sm:col-span-2 lg:col-span-1">
          <Link href="/" aria-label="Devize home" className="inline-block">
            <Logo onDark className="h-11 w-auto" />
          </Link>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/85">
            {TAGLINE}
          </p>
          {/* TODO(Blake): the street address may be your home, so every page shows only
              the town for now, and the home page JSON-LD drops the street and zip. Say
              if you want them shown. The privacy page's contact line and the /a/ footer
              still carry the full address. */}
          <address className="mt-5 text-[0.9375rem] not-italic leading-relaxed text-white/85">
            Devize, Willis, TX
            <br />
            <a
              href={`mailto:${EMAIL}`}
              className="underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
            >
              {EMAIL}
            </a>
          </address>
        </div>

        {footerNav().map((col) => {
          const box = (
          <div key={col.heading}>
            <h2 className="mb-4 text-[1.0625rem] font-extrabold tracking-[-0.02em] text-white">
              {col.heading}
            </h2>
            <ul className="space-y-2">
              {col.links.map((link) => {
                const item = (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[0.9375rem] leading-snug text-white/85 transition-colors hover:text-white hover:underline hover:underline-offset-4"
                    >
                      {link.label}
                    </Link>
                  </li>
                );
                // 17 Dec 2026 (final review): on the Sprint page its own link only jumped back to the top, past the booking
                // box right above the footer.
                return link.href === OFFER.href ? (
                  <NotOnPath key={link.href} path={SPRINT_PATH}>
                    {item}
                  </NotOnPath>
                ) : (
                  item
                );
              })}
            </ul>
          </div>
          );
          // 17 Dec 2026 (blind review of the Sprint page, at Blake's word): the industry links leave that page, whose
          // one job is the booking. Every other column stays.
          return col.heading === "Industries" ? (
            <NotOnPath key={col.heading} path={SPRINT_PATH}>
              {box}
            </NotOnPath>
          ) : (
            box
          );
        })}
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto w-full max-w-[76rem] px-5 py-6 text-xs text-white/70 md:px-6">
          {/* The fine print's one home on the site. The fuller versions are in Terms. */}
          <p className="mb-3 max-w-4xl leading-relaxed">
            {FINE_PRINT.join(" ")}
          </p>
          <p>© {new Date().getFullYear()} Devize. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
