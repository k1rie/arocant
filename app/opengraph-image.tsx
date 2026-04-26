import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Arocant — Decants de Perfumes Premium en Tuxtla Gutiérrez";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: 80,
          background:
            "radial-gradient(circle at 75% 50%, rgba(201,169,97,0.18), transparent 60%), #0a0a0a",
          color: "#f0ece4",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width="44" height="44" viewBox="0 0 40 40" fill="none">
            <line
              x1="20"
              y1="6"
              x2="20"
              y2="20"
              stroke="#c9a961"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M20 19 C 26 26 27 30 27 32 A 7 7 0 0 1 13 32 C 13 30 14 26 20 19 Z"
              fill="#c9a961"
            />
          </svg>
          <span
            style={{
              fontSize: 24,
              letterSpacing: "0.32em",
              fontWeight: 500,
            }}
          >
            AROCANT
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <span
            style={{
              fontSize: 16,
              letterSpacing: "0.3em",
              color: "#c9a961",
              textTransform: "uppercase",
            }}
          >
            Tuxtla Gutiérrez · Decants
          </span>
          <span
            style={{
              fontSize: 96,
              fontWeight: 600,
              lineHeight: 1,
              maxWidth: 900,
            }}
          >
            Tu firma <span style={{ color: "#c9a961" }}>olfativa.</span>
          </span>
          <span style={{ fontSize: 26, color: "#8a8276", maxWidth: 760 }}>
            Fragancias originales en formato decant. Entrega personal en tu
            centro comercial.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            gap: 48,
            fontSize: 18,
            color: "#8a8276",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          <span>100% Originales</span>
          <span>·</span>
          <span>12+ Fragancias</span>
          <span>·</span>
          <span>24h Entrega</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
