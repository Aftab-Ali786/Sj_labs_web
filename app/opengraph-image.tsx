import { ImageResponse } from "next/og";

export const alt = "SJ AI Labs: AI-native. Global by design. Built from India.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#0b0c10", color: "white", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72 }}>
        <div style={{ fontSize: 34, color: "#a39cff" }}>SJ AI Labs</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 700, lineHeight: 1.02, textTransform: "uppercase" }}>
          <span>AI-native.</span><span>Global by design.</span><span>Built from India.</span>
        </div>
      </div>
    ),
    size
  );
}
