"use client";

import { cn } from "@/lib/cn";
import { easeOutExpo } from "@/lib/motion";
import { motion, useInView } from "motion/react";
import { useRef, type ElementType } from "react";

type RevealTextProps = {
  /**
   * Text to reveal. Wrap a word in underscores (`_word_`) to set it in the
   * italic serif accent face.
   */
  text: string;
  as?: ElementType;
  id?: string;
  className?: string;
  /** Split into individual characters instead of words. */
  by?: "word" | "char";
  delay?: number;
  stagger?: number;
  /** Force the animation state. Defaults to "when scrolled into view". */
  play?: boolean;
};

const ACCENT = /^_(.+)_([.,!?’']*)$/;

type Word = { accent: boolean; units: { value: string; index: number }[] };

function splitText(text: string, by: "word" | "char"): Word[] {
  let index = 0;
  return text.split(" ").map(raw => {
    const match = raw.match(ACCENT);
    const word = match ? `${match[1]}${match[2]}` : raw;
    const units = by === "char" ? Array.from(word) : [word];
    return {
      accent: Boolean(match),
      units: units.map(value => ({ value, index: index++ }))
    };
  });
}

/** Text that rises out of a mask, word by word or letter by letter. */
export function RevealText({
  text,
  as: Tag = "span",
  id,
  className,
  by = "word",
  delay = 0,
  stagger,
  play
}: RevealTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const show = play ?? inView;
  const step = stagger ?? (by === "char" ? 0.035 : 0.07);

  const words = splitText(text, by);
  const plain = text.replace(/_/g, "");

  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{plain}</span>
      <span ref={ref} aria-hidden="true">
        {words.map((word, wordIndex) => (
          <span key={wordIndex}>
            {/* Clip only vertically: tight tracking and italics push glyph
                ink past their boxes horizontally, which must stay visible. */}
            <span className="-my-[0.2em] inline-flex overflow-y-clip py-[0.2em] align-bottom">
              {word.units.map(unit => (
                <motion.span
                  key={unit.index}
                  data-reveal
                  className={cn(
                    "inline-block will-change-transform",
                    word.accent && "pr-[0.06em] accent-serif"
                  )}
                  initial={{ y: "130%" }}
                  animate={show ? { y: "0%" } : { y: "130%" }}
                  transition={{
                    duration: 1.15,
                    ease: easeOutExpo,
                    delay: delay + unit.index * step
                  }}
                >
                  {unit.value}
                </motion.span>
              ))}
            </span>
            {wordIndex < words.length - 1 && " "}
          </span>
        ))}
      </span>
    </Tag>
  );
}
