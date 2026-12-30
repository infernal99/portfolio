import { ImageResponse } from "next/og";
import { DICTIONARIES, PROFILE, PROJECTS } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = DICTIONARIES.es.meta.title;

/** Tarjeta para compartir: el nombre sobre los tres carteles, como la portada. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#fff",
          color: "#111",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", padding: "48px 56px", flex: 1 }}>
          <div style={{ fontSize: 210, fontWeight: 800, letterSpacing: "-0.06em", lineHeight: 1 }}>
            {PROFILE.name}
          </div>
          <div style={{ fontSize: 38, marginTop: 20 }}>{DICTIONARIES.es.hero.role}</div>
        </div>
        <div style={{ display: "flex", height: 210 }}>
          {PROJECTS.map((p) => (
            <div
              key={p.id}
              style={{
                display: "flex",
                flex: 1,
                padding: "32px 36px",
                fontSize: 48,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                background: p.color,
                color: p.ink,
              }}
            >
              {p.name}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
