"use client";

import { Cursor } from "@/components/motion/Cursor";
import { IntroProvider } from "@/components/providers/Intro";
import { ReactLenis } from "lenis/react";
import { MotionConfig, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      {!reduceMotion && (
        <ReactLenis root options={{ lerp: 0.1, autoRaf: true }} />
      )}
      <IntroProvider>{children}</IntroProvider>
      <Cursor />
    </MotionConfig>
  );
}
