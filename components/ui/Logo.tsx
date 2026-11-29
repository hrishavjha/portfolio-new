import { cn } from "@/lib/cn";
import { LOGO, LOGO_VIEWBOX } from "@/lib/logo";

/**
 * The "hk." wordmark. Letters inherit `currentColor`; the full stop is the
 * accent unless `--logo-dot` overrides it (the navbar does this to keep the
 * dot orange through its difference blend).
 *
 * Size it with a height class; the width follows the aspect ratio.
 */
export function Logo({ className }: { className?: string }) {
  const { dot } = LOGO;
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      aria-hidden="true"
      focusable="false"
      className={cn("w-auto", className)}
    >
      <path d={LOGO.h + LOGO.k} fill="currentColor" />
      <rect
        x={dot.x}
        y={dot.y}
        width={dot.size}
        height={dot.size}
        fill="var(--logo-dot, var(--color-accent))"
      />
    </svg>
  );
}
