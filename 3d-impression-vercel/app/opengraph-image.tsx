import { ImageResponse } from "next/og";

export const alt = "3D IMPRESSION: Tu identidad. En un solo toque.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 84,
          background: "#0D0E11",
          color: "#F5F5F7",
          borderTop: "10px solid #E87A35",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700, letterSpacing: 4, color: "#E87A35" }}>
          3D IMPRESSION
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 82, fontWeight: 700, lineHeight: 1.08 }}>
            Tu identidad. En un solo toque.
          </div>
          <div style={{ fontSize: 32, color: "#9CA3AF" }}>
            Llaveros NFC multicolor y arte 3D · Bambu Lab P1S Combo (AMS)
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28 }}>
          <span style={{ color: "#9CA3AF" }}>@print3dimention</span>
          <span style={{ color: "#E87A35", fontWeight: 600 }}>Signature desde $32 USD</span>
        </div>
      </div>
    ),
    size,
  );
}
