import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/** Shared social-share card: dark background, red flag mark, big title. */
export function ogCard(title: string, subtitle: string, badge?: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1c1917",
          color: "white",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 34, fontWeight: 700 }}>
          <div style={{ width: 22, height: 40, background: "#dc2626", borderRadius: 4, transform: "skewX(-12deg)" }} />
          RedFlag Cars
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {badge && (
            <div style={{ display: "flex" }}>
              <div style={{ background: "#dc2626", borderRadius: 999, padding: "8px 22px", fontSize: 28, fontWeight: 700 }}>
                {badge}
              </div>
            </div>
          )}
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1 }}>{title}</div>
          <div style={{ fontSize: 32, color: "#d6d3d1" }}>{subtitle}</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
