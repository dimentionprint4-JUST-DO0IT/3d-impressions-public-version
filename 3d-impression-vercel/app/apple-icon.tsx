import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0D0E11",
          borderRadius: 40,
        }}
      >
        <div
          style={{
            width: 110,
            height: 132,
            borderRadius: 28,
            background: "#181A20",
            border: "6px solid #E87A35",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            padding: 18,
          }}
        >
          <div style={{ width: 18, height: 18, borderRadius: 9, border: "4px solid #9CA3AF" }} />
          <div style={{ fontSize: 34, fontWeight: 700, color: "#F5F5F7" }}>3D</div>
          <div style={{ width: 44, height: 8, borderRadius: 4, background: "#E87A35" }} />
        </div>
      </div>
    ),
    size,
  );
}
