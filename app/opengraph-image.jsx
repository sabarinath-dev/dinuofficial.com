import { ImageResponse } from "next/og";
import { SITE } from "@/content/site";

/* Share preview (WhatsApp, LinkedIn, X...). Generated at build time from content/site.js. */
export const alt = `${SITE.name}, digital marketing freelancer in Trivandrum`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 96px",
        background: "radial-gradient(circle at 85% 30%, rgba(225,29,46,.45), rgba(8,8,10,0) 55%), #08080A", color: "#F4F1EE" }}>
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#E11D2E", textTransform: "uppercase" }}>{SITE.kicker}</div>
        <div style={{ display: "flex", fontSize: 132, fontWeight: 800, lineHeight: 1, marginTop: 24, letterSpacing: -2 }}>{SITE.name}</div>
        <div style={{ display: "flex", width: 120, height: 8, background: "#E11D2E", marginTop: 36, borderRadius: 4 }} />
        <div style={{ display: "flex", fontSize: 36, color: "#9A9AA3", marginTop: 36, maxWidth: 900 }}>{SITE.tagline}</div>
      </div>
    ),
    size
  );
}
