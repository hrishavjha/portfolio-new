"use client";

import { cn } from "@/lib/cn";
import { easeOutExpo } from "@/lib/motion";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

/**
 * Cycles through words in a vertical slot.
 *
 * Every word sits in the same grid cell (the hidden copies reserve the width
 * of the longest one), so the slot never resizes mid-swap and an outgoing
 * long word is never cropped. Only the y-axis clips, with enough room for
 * serif ascenders and descenders.
 */
export function RoleTicker({
  words,
  prefix,
  play = true,
  interval = 2400,
  className
}: {
  words: string[];
  /** Rendered before every word and animated with it (e.g. a dash). */
  prefix?: ReactNode;
  play?: boolean;
  interval?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!play) return;
    const id = setInterval(
      () => setIndex(current => (current + 1) % words.length),
      interval
    );
    return () => clearInterval(id);
  }, [play, interval, words.length]);

  return (
    <span
      aria-hidden="true"
      className={cn(
        "-my-[0.15em] inline-grid overflow-y-clip py-[0.25em] align-bottom *:col-start-1 *:row-start-1",
        className
      )}
    >
      {words.map(word => (
        <span key={word} className="invisible">
          {prefix}
          {word}
        </span>
      ))}
      <AnimatePresence initial={false}>
        <motion.span
          key={words[index]}
          initial={{ y: "140%" }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-140%", opacity: 0 }}
          transition={{ duration: 0.8, ease: easeOutExpo }}
        >
          {prefix}
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
