import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export const dynamic = "force-static";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #060a13 0%, #0d1424 60%, #161433 100%)",
          color: "#e9eef6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              border: "2px solid #4d8dff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 700,
              color: "#79a9ff",
            }}
          >
            {site.initials}
          </div>
          <div style={{ fontSize: 26, color: "#8b96a8" }}>{`${site.title} · ${site.tagline}`}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>{site.name}</div>
          <div style={{ fontSize: 38, color: "#c3cbd8", marginTop: 24, maxWidth: 950 }}>
            Engineering ideas into intelligent digital experiences.
          </div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {["Java · Spring Boot", "React · Next.js", "React Native", "PostgreSQL", "AI Applications"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                fontSize: 22,
                padding: "10px 18px",
                borderRadius: 999,
                border: "1px solid rgba(148,163,184,0.3)",
                color: "#c3cbd8",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
