import "server-only";

/**
 * Guards for the admin API routes, on top of the basic auth in src/proxy.ts. A browser
 * re-sends basic-auth credentials on its own, so a page on another site could try to
 * post to these routes; refusing any request that doesn't come from this site's own
 * pages closes that door.
 */
export function sameOrigin(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site) return site === "same-origin";
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

export function refuse(message: string, status: number) {
  return Response.json({ ok: false, error: message }, { status, headers: { "Cache-Control": "no-store" } });
}
