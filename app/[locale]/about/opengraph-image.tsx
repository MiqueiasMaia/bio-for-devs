import { ImageResponse } from "next/og";

export const alt = "Manoel Miqueias Maia — Bio for Devs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#0a0e14",
          padding: "72px 80px",
          fontFamily: "monospace",
        }}
      >
        {/* Window chrome dots */}
        <div style={{ display: "flex", gap: 10, marginBottom: 56 }}>
          <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#ef4444" }} />
          <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#f59e0b" }} />
          <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#22c55e" }} />
        </div>

        {/* Code comment */}
        <div style={{ display: "flex", color: "#4ade80", fontSize: 22, marginBottom: 20 }}>
          {"// author"}
        </div>

        {/* Name */}
        <div
          style={{
            display: "flex",
            color: "#f0f6fc",
            fontSize: 80,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: "-2px",
          }}
        >
          Manoel Miqueias Maia
        </div>

        {/* Role */}
        <div
          style={{
            display: "flex",
            color: "#8b949e",
            fontSize: 28,
            marginTop: 24,
          }}
        >
          PhD student · Research Scholar, UIUC · Professor
        </div>

        {/* Affiliation */}
        <div
          style={{
            display: "flex",
            color: "#4ade80",
            fontSize: 22,
            marginTop: 16,
            opacity: 0.8,
          }}
        >
          Fiocruz Ceará · Universidade de Fortaleza
        </div>

        {/* Footer row */}
        <div
          style={{
            display: "flex",
            marginTop: "auto",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div style={{ display: "flex", color: "#6e7681", fontSize: 20 }}>
            Creator of Bio for Devs
          </div>
          <div
            style={{
              display: "flex",
              color: "#4ade80",
              fontSize: 22,
              border: "1px solid #4ade8040",
              padding: "8px 20px",
            }}
          >
            biofor.dev/about
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
