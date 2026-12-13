import { ImageResponse } from "next/og";
import { portfolio as p } from "@/lib/data";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = p.site.title;
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 80, background: "#14161a", color: "#ececee" }}>
        <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{p.personal.name}</div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#949ca3" }}>{p.personal.headline}</div>
      </div>
    ),
    size
  );
}
