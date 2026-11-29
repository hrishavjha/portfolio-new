import { LOGO, LOGO_VIEWBOX } from "@/lib/logo";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon. iOS rounds the corners itself, so fill the square. */
export default function AppleIcon() {
  const width = 124;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0a0a0a"
      }}
    >
      <svg
        width={width}
        height={(LOGO.height / LOGO.width) * width}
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
    </div>,
    size
  );
}
