import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.fullName} — ${site.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TAGS = [
  { label: "AI & Systems", color: "#2F7BFF", bg: "rgba(47, 123, 255, 0.1)" },
  { label: "Product", color: "#FF5FA2", bg: "rgba(255, 95, 162, 0.1)" },
  { label: "Design Eng", color: "#8E6BFF", bg: "rgba(142, 107, 255, 0.1)" },
  { label: "Growth", color: "#D97706", bg: "rgba(245, 158, 11, 0.12)" },
  { label: "Infra", color: "#0D9488", bg: "rgba(18, 184, 134, 0.1)" },
];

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
          padding: "64px 76px",
          backgroundColor: "#F5F6FA",
          backgroundImage: "radial-gradient(rgba(20, 32, 74, 0.12) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
          color: "#14204A",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        }}
      >
        {/* Top bar: N medallion + location */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "68px",
                height: "68px",
                borderRadius: "9999px",
                backgroundColor: "#FFFFFF",
                border: "7px solid #FF5236",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "34px",
                fontWeight: 800,
                color: "#14204A",
                boxShadow: "0 10px 26px -10px rgba(20, 32, 74, 0.22)",
              }}
            >
              N
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "24px", fontWeight: 700, letterSpacing: "-0.02em" }}>{site.fullName}</span>
              <span style={{ fontSize: "18px", color: "#55607A" }}>Building Tandem at Joveo · {site.city}</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "9999px",
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #D9DFEE",
              fontSize: "17px",
              fontWeight: 600,
              color: "#55607A",
            }}
          >
            <span>High agency first</span>
          </div>
        </div>

        {/* Center headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.035em",
              color: "#14204A",
            }}
          >
            {site.headline}
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              gap: "8px",
              fontSize: "32px",
              fontWeight: 500,
              lineHeight: 1.25,
              letterSpacing: "-0.02em",
              color: "#7C87A1",
            }}
          >
            <span>My work sits between</span>
            <span style={{ color: "#14204A", fontWeight: 600 }}>Product,</span>
            <span style={{ color: "#14204A", fontWeight: 600 }}>Engineering</span>
            <span>and</span>
            <span style={{ color: "#14204A", fontWeight: 600 }}>Design.</span>
          </div>
        </div>

        {/* Bottom bar: Stack pills + domain */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "12px" }}>
            {TAGS.map((tag) => (
              <div
                key={tag.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "10px 18px",
                  borderRadius: "14px",
                  backgroundColor: "#FFFFFF",
                  border: `2px solid ${tag.color}55`,
                  boxShadow: `0 4px 0 ${tag.color}26`,
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "#14204A",
                }}
              >
                <span
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "9999px",
                    backgroundColor: tag.color,
                    marginRight: "10px",
                  }}
                />
                {tag.label}
              </div>
            ))}
          </div>

          <span style={{ fontSize: "18px", fontWeight: 600, color: "#55607A" }}>
            {site.url.replace(/^https?:\/\//, "")}
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
