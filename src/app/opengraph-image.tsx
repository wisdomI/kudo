import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

export const alt = "KUDO — Good ideas deserve good websites";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(path.join(process.cwd(), "public/logo/kudo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#101116",
          color: "#F5F6FA",
          padding: "72px",
        }}
      >
        {/* next/og renders this tree with Satori, which only supports img. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={248} height={179} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 68,
              lineHeight: 0.98,
              letterSpacing: "-0.045em",
              maxWidth: 900,
            }}
          >
            Good ideas deserve good websites.
          </div>
          <div style={{ marginTop: 24, fontSize: 28, color: "#B0B6C4" }}>
            Websites for Nigerian businesses, from $80 or ₦80,000.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
