import { ImageResponse } from "next/og"
import { siteConfig } from "@/lib/site-config"

export const runtime = "edge"
export const contentType = "image/png"
export const size = {
  width: 1200,
  height: 630,
}
export const alt = "Ayoub Cherguelaine portfolio"

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px",
        color: "#060612",
        background:
          "linear-gradient(135deg, #f5f4f3 0%, #f8f6f3 65%, #c1f760 100%)",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 12,
          fontSize: 24,
          color: "#365512",
        }}
      >
        <span>AI Agents</span>
        <span>•</span>
        <span>Applied AI</span>
        <span>•</span>
        <span>Automation</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05 }}>
          {siteConfig.name}
        </div>
        <div style={{ fontSize: 34, color: "#365512" }}>{siteConfig.role}</div>
        <div style={{ fontSize: 24, color: "#62626b", maxWidth: "88%" }}>
          AI agents, workflow automation, and document intelligence.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 22,
          color: "#365512",
        }}
      >
        <span>{new URL(siteConfig.url).hostname}</span>
        <span>Portfolio</span>
      </div>
    </div>,
    size,
  )
}
