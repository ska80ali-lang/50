import { ImageResponse } from "next/og";

export const alt = "50 Memory Techniques Every Student Should Know — The Student’s Memory Mastery Guide";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const steps = ["Understand", "Chunk", "Connect", "Visualize", "Retrieve", "Space", "Test"];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #101A2C 0%, #16233B 60%, #2457D6 140%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, color: "#FFC857", fontWeight: 700 }}>
          THE STUDENT’S MEMORY MASTERY GUIDE
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 32 }}>
          <div style={{ display: "flex", fontSize: 220, fontWeight: 800, lineHeight: 0.8, color: "#FFC857" }}>50</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 64, fontWeight: 800, lineHeight: 1.02 }}>
            <span>Memory Techniques</span>
            <span style={{ fontSize: 40, fontWeight: 600, color: "rgba(255,255,255,0.8)", marginTop: 8 }}>
              Every Student Should Know
            </span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 8, fontSize: 19, color: "rgba(255,255,255,0.75)" }}>
            {steps.map((s, i) => (
              <span key={s} style={{ display: "flex" }}>
                {s}
                {i < steps.length - 1 ? " →" : ""}
              </span>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              background: "#FFC857",
              color: "#101A2C",
              padding: "10px 22px",
              borderRadius: 999,
              fontSize: 24,
              fontWeight: 800,
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            486 pages + 6 bonus tools
          </div>
        </div>
      </div>
    ),
    size,
  );
}
