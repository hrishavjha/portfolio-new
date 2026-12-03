"use client";

import { cn } from "@/lib/cn";
import { useFinePointer } from "@/lib/hooks";
import { easeOutExpo } from "@/lib/motion";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring
} from "motion/react";
import { useEffect, useState } from "react";

type Variant = "default" | "link" | "view";

const INTERACTIVE =
  "a, button, [role='button'], input, textarea, select, label";

/**
 * A precise dot plus a trailing ring. Elements can opt into a richer state
 * with `data-cursor="view"` and an optional `data-cursor-label`.
 */
export function Cursor() {
  const finePointer = useFinePointer();
  const reduceMotion = useReducedMotion();
  const enabled = finePointer && !reduceMotion;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const opacity = useMotionValue(0);
  const ringX = useSpring(x, { stiffness: 420, damping: 38, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 420, damping: 38, mass: 0.6 });

  const [variant, setVariant] = useState<Variant>("default");
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      opacity.set(1);
    };
    const onOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const custom = target?.closest<HTMLElement>("[data-cursor]");
      if (custom) {
        setVariant((custom.dataset.cursor as Variant) ?? "link");
        setLabel(custom.dataset.cursorLabel ?? "");
        return;
      }
      setVariant(target?.closest(INTERACTIVE) ? "link" : "default");
      setLabel("");
    };
    const onLeave = () => opacity.set(0);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, x, y, opacity]);

  if (!enabled) return null;

  const isView = variant === "view";

  return (
    // The blend lives on this wrapper: it is a stacking context, so blending on
    // the children would only mix with each other and never with the page.
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-100",
        !isView && "mix-blend-difference"
      )}
    >
      <motion.div
        className="absolute top-0 left-0"
        style={{ x: ringX, y: ringY, opacity }}
      >
        <motion.div
          className={cn(
            "flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border",
            isView ? "border-accent bg-accent" : "border-bone/70"
          )}
          animate={{
            width: isView ? 104 : variant === "link" ? 56 : 32,
            height: isView ? 104 : variant === "link" ? 56 : 32
          }}
          transition={{ duration: 0.45, ease: easeOutExpo }}
        >
          <motion.span
            className="text-label whitespace-nowrap text-ink"
            animate={{ opacity: isView ? 1 : 0, scale: isView ? 1 : 0.6 }}
            transition={{ duration: 0.3, ease: easeOutExpo }}
          >
            {label || "View"} ↗
          </motion.span>
        </motion.div>
      </motion.div>

      <motion.div className="absolute top-0 left-0" style={{ x, y, opacity }}>
        <motion.div
          className="size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bone"
          animate={{ scale: isView ? 0 : 1 }}
          transition={{ duration: 0.25 }}
        />
      </motion.div>
    </div>
  );
}
