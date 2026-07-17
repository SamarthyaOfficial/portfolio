import { ImageResponse } from "next/og";
import { site } from "@/data/content";

// Generates the 1200×630 card shown when the link is pasted into
// LinkedIn / WhatsApp / Twitter. Prerendered at build time — edit content.ts to change it.
export const alt = `${site.name} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "#0a0a0a",
          backgroundImage:
            "radial-gradient(circle at 30% 20%, rgba(16,185,129,0.18), transparent 55%)",
          padding: "80px",
        }}
      >
        <div
          style={{
            color: "#10b981",
            fontSize: 30,
            letterSpacing: 4,
            textTransform: "uppercase",
            marginBottom: 24,
          }}
        >
          Portfolio
        </div>
        <div
          style={{
            color: "#f4f4f5",
            fontSize: 92,
            fontWeight: 700,
            lineHeight: 1.05,
          }}
        >
          {site.name}
        </div>
        <div style={{ color: "#a1a1aa", fontSize: 40, marginTop: 28 }}>
          {site.title}
        </div>
      </div>
    ),
    { ...size },
  );
}
