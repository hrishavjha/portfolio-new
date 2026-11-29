import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

/** The hairline + mono label row that opens every section. */
export function SectionHeader({
  index,
  label,
  aside,
  tone = "dark",
  className
}: {
  index: string;
  label: string;
  aside?: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 border-t pt-4 text-label md:grid-cols-12",
        tone === "dark"
          ? "border-line text-muted"
          : "border-line-dark text-muted-dark",
        className
      )}
    >
      <span className="md:col-span-3">({index})</span>
      <span className="text-right md:col-span-6 md:text-left">{label}</span>
      {aside && (
        <span className="hidden text-right md:col-span-3 md:block">
          {aside}
        </span>
      )}
    </div>
  );
}
