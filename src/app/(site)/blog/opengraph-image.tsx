import { ImageResponse } from "next/og";
import { SERIES } from "@/lib/site";

/** The share card for /blog itself. */
export const alt = `${SERIES.name} by Devize`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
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
        <div style={{ fontSize: 40, fontWeight: 600, letterSpacing: "-0.02em" }}>devize</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.03, letterSpacing: "-0.035em" }}>{SERIES.name}</div>
          <div style={{ fontSize: 30, color: "rgba(255,255,255,0.72)", maxWidth: 950 }}>{SERIES.tagline}</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
