"use client";

import { usePrefersReducedMotion } from "@/lib/hooks";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue
} from "motion/react";
import { useRef } from "react";

/** A paragraph whose words light up one by one as it scrolls through view. */
export function ScrollReveal({
  text,
  className
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.5"]
  });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) =>
          reduceMotion ? (
            <span key={i}>{word} </span>
          ) : (
            <Word
              key={i}
              progress={scrollYProgress}
              range={[i / words.length, (i + 1) / words.length]}
            >
              {word}
            </Word>
          )
        )}
      </span>
    </p>
  );
}

function Word({
  children,
  progress,
  range
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{" "}
    </>
  );
}
