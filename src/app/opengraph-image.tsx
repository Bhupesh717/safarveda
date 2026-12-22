import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — Private India Journeys & Chauffeur Fleet`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #171412 0%, #164E54 100%)",
          color: "#FBF8F3",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#C49A4F",
          }}
        >
          <span>Private India Journeys · Est. {siteConfig.foundedYear}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 920 }}>
          <div style={{ fontSize: 92, fontWeight: 600, lineHeight: 1.02 }}>
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: 30,
              color: "rgba(251,248,243,0.82)",
              fontFamily: "sans-serif",
              lineHeight: 1.4,
            }}
          >
            Tailor-made destinations across all of India, curated itineraries with inquiry-first
            planning, and our owned chauffeur-driven fleet.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(196,154,79,0.4)",
            paddingTop: 24,
            fontSize: 20,
            fontFamily: "sans-serif",
            color: "rgba(251,248,243,0.72)",
          }}
        >
          <span>Rajasthan · Golden Triangle · Kerala · Ladakh · Gujarat · Northeast</span>
          <span style={{ color: "#C49A4F" }}>Inquire For Your Custom Route</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
