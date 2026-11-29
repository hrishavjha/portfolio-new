"use client";

import { site } from "@/content/site";
import { LOGO, LOGO_VIEWBOX } from "@/lib/logo";
import { easeInOutQuart, easeOutExpo } from "@/lib/motion";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect } from "react";

/** Each letter rises out of the SVG's own bounds, which act as the mask. */
const LETTERS = [
  { key: "h", d: LOGO.h, delay: 0.15 },
  { key: "k", d: LOGO.k, delay: 0.27 }
];

const easeOutBack = [0.34, 1.56, 0.64, 1] as const;

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const progress = useMotionValue(0);
  const counter = useTransform(progress, value =>
    String(Math.round(value)).padStart(3, "0")
  );
  const barScale = useTransform(progress, [0, 100], [0, 1]);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const controls = animate(progress, 100, {
      duration: 1.7,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => {
        timeout = setTimeout(onComplete, 200);
      }
    });
    return () => {
      controls.stop();
      clearTimeout(timeout);
    };
  }, [progress, onComplete]);

  return (
    <motion.div
      data-preloader
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-90 flex flex-col justify-between bg-ink-2 gutter pt-6 pb-6 text-bone md:pb-8"
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ duration: 1, ease: easeInOutQuart }}
    >
      <div className="flex justify-between text-label text-muted">
        <span>{site.name}</span>
        <span>Software Engineer</span>
      </div>

      <div className="flex justify-center">
        <svg
          viewBox={LOGO_VIEWBOX}
          className="h-14 w-auto md:h-20"
          aria-hidden="true"
        >
          {LETTERS.map(letter => (
            <motion.path
              key={letter.key}
              d={letter.d}
              fill="currentColor"
              style={{ transformBox: "fill-box" }}
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{
                duration: 1,
                ease: easeOutExpo,
                delay: letter.delay
              }}
            />
          ))}
          <motion.rect
            x={LOGO.dot.x}
            y={LOGO.dot.y}
            width={LOGO.dot.size}
            height={LOGO.dot.size}
            className="fill-accent"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, ease: easeOutBack, delay: 0.7 }}
          />
        </svg>
      </div>

      <div className="flex items-end justify-between gap-6">
        <motion.span className="font-mono text-[clamp(4.5rem,16vw,14rem)] leading-[0.8] font-light tracking-tighter tabular-nums">
          {counter}
        </motion.span>
        <div className="mb-2 w-1/3 max-w-xs">
          <p className="mb-3 text-right text-label text-muted">
            Loading experience
          </p>
          <div className="h-px w-full overflow-hidden bg-line">
            <motion.div
              className="h-full origin-left bg-accent"
              style={{ scaleX: barScale }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
