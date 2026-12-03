import { site } from "@/content/site";
import { LOGO, LOGO_VIEWBOX } from "@/lib/logo";
import { ImageResponse } from "next/og";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Satori needs raw TTF/OTF data, so pull a subset of the font from Google
 * Fonts at build time. If the network is unavailable the image still renders
 * with the default font.
 */
async function loadGoogleFont(family: string, text: string) {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`
    ).then(res => res.text());
    const url = css.match(
      /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/
    )?.[1];
    if (!url) return null;
    return await fetch(url).then(res => res.arrayBuffer());
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const role = "Senior Software Engineer, building ";
  const accent = "AI products";
  const meta = [
    "hrishavkumar.com",
    `Based in ${site.location}`,
    "(01) Portfolio"
  ];

  const [geist, geistMono, serif] = await Promise.all([
    loadGoogleFont("Geist:wght@600", site.name + role),
    loadGoogleFont("Geist+Mono:wght@500", meta.join("").toUpperCase()),
    loadGoogleFont("Instrument+Serif:ital@1", accent)
  ]);

  const fonts = [
    geist && { name: "Geist", data: geist, weight: 600 as const },
    geistMono && { name: "Geist Mono", data: geistMono, weight: 500 as const },
    serif && { name: "Instrument Serif", data: serif, style: "italic" as const }
  ].filter(font => font !== null);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px 64px",
        background: "#0a0a0a",
        color: "#edebe6",
        fontFamily: "Geist"
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "Geist Mono",
          fontSize: 20,
          letterSpacing: 2.4,
          textTransform: "uppercase",
          color: "#8a8781"
        }}
      >
        <svg
          width={(LOGO.width / LOGO.height) * 44}
          height={44}
          viewBox={LOGO_VIEWBOX}
        >
          <path d={LOGO.h + LOGO.k} fill="#edebe6" />
          <rect
            x={LOGO.dot.x}
            y={LOGO.dot.y}
            width={LOGO.dot.size}
            height={LOGO.dot.size}
            fill="#ff5a1f"
          />
        </svg>
        <span>{meta[0]}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: 148,
            lineHeight: 0.86,
            letterSpacing: -8,
            fontWeight: 600
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            marginTop: 28,
            fontSize: 30,
            color: "#d9d6cf"
          }}
        >
          <span style={{ whiteSpace: "pre" }}>{role}</span>
          <span
            style={{
              fontFamily: "Instrument Serif",
              fontStyle: "italic",
              fontSize: 44,
              color: "#ff5a1f"
            }}
          >
            {accent}
          </span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(237,235,230,0.14)",
          paddingTop: 22,
          fontFamily: "Geist Mono",
          fontSize: 18,
          letterSpacing: 2,
          textTransform: "uppercase",
          color: "#8a8781"
        }}
      >
        <span>{meta[1]}</span>
        <span style={{ color: "#ff5a1f" }}>{meta[2]}</span>
      </div>
    </div>,
    { ...size, fonts }
  );
}
