import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { CARD } from "@/lib/colors";

export const alt =
  "Devize: Your prospects are searching for your services, but are they finding you?";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The logo file for dark backgrounds. Read here, not redrawn, so the card always carries the current logo. */
const LOGO_FILE = readFileSync(join(process.cwd(), "public/brand/devize-logo-deep-pine-on-dark.svg")).toString("base64");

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
          background:
            CARD.bg,
          color: "white",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* The file is 1157 by 372, with a little room around the word: pulled left so the "d" lines up with the headline. */}
        <img src={`data:image/svg+xml;base64,${LOGO_FILE}`} alt="" width={230} height={74} style={{ marginLeft: -3 }} />

        {/* Bottom block: headline + subline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 500,
              lineHeight: 1.05,
              letterSpacing: "-0.025em",
              maxWidth: 1000,
            }}
          >
            Your prospects are searching for your services, but are they
            finding you?
          </div>
          <div
            style={{
              fontSize: 28,
              color: CARD.soft,
              fontWeight: 400,
            }}
          >
            AI implementation advisory for service businesses.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
