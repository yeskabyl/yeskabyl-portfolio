import { ImageResponse } from "next/og";
import { experience, profile } from "@/lib/content";

export const alt = `${profile.name} — ${profile.headline.lead} ${profile.headline.accent}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview card, generated at build time. */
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
          background: "#08080a",
          backgroundImage:
            "radial-gradient(ellipse 70% 60% at 50% -10%, rgba(139,116,255,0.32), transparent 70%)",
          color: "#ededf0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              border: "1px solid rgba(255,255,255,0.14)",
              background: "#111115",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              letterSpacing: 2,
            }}
          >
            {profile.initials}
          </div>
          <div style={{ fontSize: 26, color: "#9b9ba6" }}>{profile.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: -3, lineHeight: 1.02 }}>
            {profile.headline.lead}
          </div>
          <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: -3, lineHeight: 1.1, color: "#a594ff" }}>
            {profile.headline.accent}
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, fontSize: 24, color: "#9b9ba6" }}>
          <span>{experience[0].role} @ {experience[0].company}</span>
          <span style={{ color: "#5c5c66" }}>·</span>
          <span>Software Engineering, Astana IT University</span>
        </div>
      </div>
    ),
    size,
  );
}
