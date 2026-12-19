import { ImageResponse } from "next/og";
import { CONSOLES } from "@/versions/v1/data";

export const alt = "Retrofy concept by Nahom Girma: onboarding and paywall prototype";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CARTS = [
  { colors: CONSOLES[2].colors, rotate: 12, top: 60 },
  { colors: CONSOLES[4].colors, rotate: 0, top: 0 },
  { colors: CONSOLES[1].colors, rotate: -12, top: 36 },
];

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 80px",
        background: "linear-gradient(135deg, #0B0620, #3A1580)",
        color: "white",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 560 }}>
        <div style={{ display: "flex", color: "#FFD23F", fontSize: 30, letterSpacing: 8 }}>
          RETROFY CONCEPT
        </div>
        <div style={{ display: "flex", fontSize: 66, lineHeight: 1.1, marginTop: 24 }}>
          Your childhood, back in your pocket
        </div>
        <div style={{ display: "flex", color: "#C9BEF2", fontSize: 26, marginTop: 28 }}>
          By Nahom Girma. Unofficial, not affiliated with CJ Apps.
        </div>
      </div>
      <div style={{ display: "flex" }}>
        {CARTS.map(({ colors, rotate, top }) => (
          <div
            key={rotate}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              width: 165,
              height: 204,
              marginLeft: -20,
              marginTop: top,
              padding: "32px 0 18px",
              borderRadius: 24,
              transform: `rotate(${rotate}deg)`,
              background: `linear-gradient(180deg, ${colors[0]}, ${colors[1]})`,
            }}
          >
            <div
              style={{
                width: 117,
                height: 84,
                borderRadius: 12,
                background: "rgba(255,255,255,0.85)",
              }}
            />
            <div
              style={{ width: 93, height: 15, borderRadius: 4, background: "rgba(0,0,0,0.25)" }}
            />
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}
