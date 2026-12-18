// Source de src/app/opengraph-image.png. Pour régénérer l'image : replacer ce fichier
// dans src/app/, lancer npm run build, copier out/opengraph-image vers
// src/app/opengraph-image.png, puis remettre ce fichier dans scripts/.
import { ImageResponse } from "next/og";
import { profile } from "@/data/cv";

// Image d'aperçu pour LinkedIn, WhatsApp, X… (générée au build).
export const dynamic = "force-static";
export const alt = `${profile.fullName}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const hex = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 180) * (60 * i - 90);
    return `${Math.round(cx + r * Math.cos(a))},${Math.round(cy + r * Math.sin(a))}`;
  }).join(" ");

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#111315",
          color: "#f5f4f0",
          padding: "72px 80px",
          position: "relative",
        }}
      >
        <svg width="420" height="420" viewBox="0 0 420 420" style={{ position: "absolute", right: 60, top: 105 }}>
          <polygon points={hex(210, 210, 190)} fill="none" stroke="#3d434a" strokeWidth="2" strokeDasharray="8 10" />
          <polygon points={hex(210, 210, 120)} fill="#2a1f18" stroke="#d9824b" strokeWidth="3" />
          <polygon points={hex(210, 210, 40)} fill="#d9824b" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 700 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 30, color: "#92979d" }}>{profile.title}</div>
            <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.02, marginTop: 24, letterSpacing: -2 }}>
              {profile.fullName}
            </div>
          </div>
          <div style={{ fontSize: 32, lineHeight: 1.3, color: "#f5f4f0" }}>{profile.headline}</div>
          <div style={{ display: "flex", fontSize: 24, color: "#d9824b" }}>Java · Spring Boot · Architecture hexagonale</div>
        </div>
      </div>
    ),
    size,
  );
}
