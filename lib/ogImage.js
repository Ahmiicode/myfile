import { ImageResponse } from "next/og";
import { SITE } from "@/lib/seo";

export const ogSize = { width: 1200, height: 630 };

// Shared 1200x630 social card used by opengraph-image and twitter-image.
export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0a",
          color: "#ffffff",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 8, color: "#D4AF37", textTransform: "uppercase" }}>
          {SITE.brand}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 800, lineHeight: 1.05 }}>
            {SITE.name}
          </div>
          <div style={{ display: "flex", fontSize: 48, marginTop: 20, color: "#D4AF37" }}>
            {SITE.jobTitle}
          </div>
          <div style={{ display: "flex", fontSize: 30, marginTop: 28, color: "#bdbdbd" }}>
            Next.js · React · Shopify · WordPress · Custom Software
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#8a8a8a" }}>
          buildsbyahmad.online
        </div>
      </div>
    ),
    { ...ogSize }
  );
}
