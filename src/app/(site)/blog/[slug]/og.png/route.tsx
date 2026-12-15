import { ImageResponse } from "next/og";
import { formatDate } from "@/lib/blog/format";
import { getPost, getPosts } from "@/lib/blog/posts";
import { AUTHOR, SERIES } from "@/lib/site";

/**
 * Each post's share card, at a fixed address (/blog/<slug>/og.png) so the page's Open
 * Graph and X tags and its BlogPosting structured data can all name the same image.
 * Built with the site.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  const title = post?.title ?? SERIES.name;
  const byline = post ? `${formatDate(post.date)} · ${AUTHOR.name}` : "";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #0A0420 0%, #1D1042 40%, #3A1E7A 75%, #5A1FBF 100%)",
          color: "white",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 600, letterSpacing: "-0.02em" }}>devize</div>
          <div style={{ display: "flex", fontSize: 26, fontWeight: 700, color: "#CDB9FA", letterSpacing: "0.02em" }}>{SERIES.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div style={{ display: "flex", fontSize: title.length > 60 ? 64 : 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.035em", maxWidth: 1050 }}>{title}</div>
          {byline && <div style={{ display: "flex", fontSize: 28, color: "rgba(255,255,255,0.72)" }}>{byline}</div>}
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
