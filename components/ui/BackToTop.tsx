"use client";

import { Arrow } from "@/components/ui/Arrow";
import { RollText } from "@/components/ui/RollText";
import { cn } from "@/lib/cn";
import { useLenis } from "lenis/react";

export function BackToTop({ className }: { className?: string }) {
  const lenis = useLenis();

  const scrollToTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0 });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className={cn(
        "group inline-flex cursor-pointer items-center gap-2 uppercase",
        className
      )}
    >
      <RollText>Back to top</RollText>
      <Arrow className="-rotate-45 transition-transform duration-500 group-hover:-translate-y-0.5" />
    </button>
  );
}
