import { ImageResponse } from "next/og";

export const alt = "PitAI — your AI race engineer for F1 25";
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
          justifyContent: "center",
          padding: "80px",
          background: "#07090b",
          color: "#eef4f7",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            color: "#2dd4bf",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 6,
          }}
        >
          <div
            style={{
              width: 10,
              height: 44,
              borderRadius: 5,
              background: "#2dd4bf",
            }}
          />
          PITAI
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 84,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: -2,
          }}
        >
          Box lap 18.
        </div>
        <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05, color: "#a7b6c2" }}>
          Know why. Every lap.
        </div>
        <div style={{ marginTop: 36, fontSize: 32, color: "#a7b6c2" }}>
          Your AI race engineer for F1 25 — verdict, relative, tyres, fuel.
        </div>
      </div>
    ),
    size,
  );
}
