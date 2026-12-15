import { NextResponse, type NextRequest } from "next/server";

/**
 * Blake's admin (the AI Radar at /admin/radar, the blog editor at /admin/blog, and
 * their API routes) runs only on his Mac, under `npm run blog`. On www.devize.ai and
 * every other deployment these paths are a plain 404: there is no hosted admin, so
 * there is no password or token to manage. (Blake, 2026-12-14: no outside API tokens.)
 *
 * Locally, only requests addressed to this machine are let through. `npm run blog`
 * also listens on 127.0.0.1 only; checking the Host header as well stops a web page
 * from reaching the editor through DNS tricks.
 *
 * Every admin response says noindex, on top of robots.txt and the pages' own meta tag.
 */

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

export function proxy(request: NextRequest) {
  const noindex = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" };
  const host = (request.headers.get("host") ?? "").replace(/:\d+$/, "").toLowerCase();

  if (process.env.NODE_ENV !== "development" || !LOCAL_HOSTS.has(host)) {
    return new NextResponse("Not found", { status: 404, headers: noindex });
  }

  const res = NextResponse.next();
  for (const [k, v] of Object.entries(noindex)) res.headers.set(k, v);
  return res;
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*"],
};
