/**
 * Site-wide settings for the blog ("The SMB AI Brief") and the AI News Radar.
 * Everything the blog prints about Devize, the series and its author comes from
 * here, so a change in this one file reaches every post, the RSS feed, the
 * structured data and the weekly radar email.
 *
 * TODO(Blake): check every line marked TODO before the first post goes live.
 */

export const SITE = {
  /** No trailing slash. Canonical URLs, the sitemap and the feed are built on it. */
  url: "https://www.devize.ai",
  brand: "Devize",
  /** The organization's logo, for BlogPosting.publisher.logo. */
  logo: "/sig/devize-logo.png",
  locale: "en_US",
} as const;

export const SERIES = {
  name: "The SMB AI Brief",
  /** The /blog index's H1 and the feed's title. */
  // 17 Dec 2026 (Blake, "Yes, change both"): service businesses, like the site's line.
  tagline: "Practical AI moves for service businesses, every week.",
  // TODO(Blake): the meta description for /blog (Google shows about 155 characters).
  description:
    "A weekly brief for owners and operators of businesses with 5 to 200 employees: what shipped in AI this week, how to use it to add revenue or cut overhead, and one process rebuilt with AI.",
  /** Where the posts live on the site: /blog/<slug>. The list of them is on Resources. */
  path: "/blog",
} as const;

/**
 * The Resources page (Blake, 15 Dec 2026: no "AI Automation" tab, "This should simply be the
 * resources tab, this is where the hub will be"): the newest post, every post with a filter by
 * industry, and the industry guides (the hubs). /blog and /ai-automation redirect here
 * (next.config.ts); the posts keep their /blog/<slug> addresses and the hubs their
 * /ai-automation/<industry> ones.
 */
export const RESOURCES = {
  name: "Resources",
  path: "/resources",
  // DRAFT: for Blake. The page's H1, the line under it and its meta description.
  title: "Learn where AI fits in your business.",
  lead: "The SMB AI Brief, our weekly read on what changed in AI and how a business can use it, plus a guide for each industry with automation ideas and answers to the questions owners ask.",
  description: "The SMB AI Brief and industry guides from Devize: practical AI for owners and operators of businesses with 5 to 200 employees, with every post sortable by industry.",
} as const;

export const AUTHOR = {
  name: "Blake McGuire",
  role: "Owner, Devize",
  /** In public/. Already on the site for /about. */
  photo: "/blake.jpg",
  // TODO(Blake): your LinkedIn profile URL. It goes into every post's author box and
  // into the structured data (Person.sameAs), which helps Google tie the posts to you.
  // Leave it empty and both are simply left out.
  linkedin: "",
  // TODO(Blake): the author box under every post. Two or three sentences, your words.
  bio: "Blake runs Devize, where the team reviews how a business makes and spends money, then builds the AI automations that add revenue or cut recurring overhead.",
} as const;

export const CTA = {
  // TODO(Blake): your booking link (Calendly, Cal.com, HubSpot meetings...). Until then
  // the button goes to the contact form on the home page. It moves the blog posts' button only: the Sprint
  // page's booking box (AuditRequest at #book in src/app/(site)/ai-profit-sprint/page.tsx) needs its own change.
  bookingUrl: "/#contact",
  heading: "Want this done for your business?",
  // 15 Dec 2026: what we do, without the P&L (Blake: too much P&L focus), and the quiz as the
  // second way in for a reader who isn't ready for a call. DRAFT: for Blake.
  body: "We find where AI will pay in your business, build it into the systems your team already uses, and keep it running. Book a call for a straight answer, or start with your free AI Readiness Assessment.",
  button: "Book a call",
} as const;

/** The weekly radar email links back to the admin page. */
export const ADMIN_PATH = "/admin";

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}
