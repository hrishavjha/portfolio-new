"use client";

import { cn } from "@/lib/cn";
import { wrap } from "@/lib/motion";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity
} from "motion/react";
import { Fragment, useRef } from "react";

const COPIES = 4;

/**
 * An endless strip of words. It drifts on its own and speeds up (or reverses)
 * with the velocity and direction of the page scroll.
 */
export function Marquee({
  items,
  baseVelocity = 2.5,
  className
}: {
  items: string[];
  /** Percent of one copy's width per second. */
  baseVelocity?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false
  });
  const x = useTransform(baseX, value => `${wrap(-100 / COPIES, 0, value)}%`);
  const direction = useRef(-1);

  useAnimationFrame((_, delta) => {
    if (reduceMotion) return;
    const factor = velocityFactor.get();
    if (factor < 0) direction.current = 1;
    else if (factor > 0) direction.current = -1;

    let moveBy = direction.current * (baseVelocity / COPIES) * (delta / 1000);
    moveBy += moveBy * Math.abs(factor);
    baseX.set(baseX.get() + moveBy);
  });

  return (
    // Clip only horizontally: at headline line-heights, descenders and the
    // serif italics overflow their line box and must stay visible.
    <div
      className={cn("overflow-x-clip py-[0.12em] whitespace-nowrap", className)}
    >
      <motion.div className="flex w-max" style={{ x }}>
        {Array.from({ length: COPIES }, (_, copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center"
            aria-hidden={copy > 0 || undefined}
          >
            {items.map((item, i) => (
              <Fragment key={item}>
                <span
                  className={cn(
                    "px-[0.35em]",
                    i % 2 === 1 && "accent-serif text-muted"
                  )}
                >
                  {item}
                </span>
                <Star />
              </Fragment>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function Star() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="mx-[0.2em] size-[0.42em] shrink-0 text-accent"
      fill="currentColor"
    >
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  );
}
