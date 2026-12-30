import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Finland Experience";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 64,
          background: "linear-gradient(160deg, #0b3b4f 0%, #14666b 55%, #e8a33d 130%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>Finland Experience</div>
        <div style={{ fontSize: 36, marginTop: 20, opacity: 0.92 }}>
          Discover the real Finland — places, events and routes
        </div>
      </div>
    ),
    size,
  );
}
