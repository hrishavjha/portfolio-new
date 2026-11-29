"use client";

import { useSyncExternalStore } from "react";

/**
 * Subscribe to a CSS media query. Returns `false` during SSR and hydration so
 * markup always matches, then the real value on the client.
 */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    callback => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", callback);
      return () => mql.removeEventListener("change", callback);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}

/** True for mouse / trackpad users who can hover precisely. */
export function useFinePointer() {
  return useMediaQuery("(hover: hover) and (pointer: fine)");
}

/**
 * `prefers-reduced-motion`, but hydration-safe: use this (not Motion's
 * `useReducedMotion`) whenever the answer changes the rendered markup.
 */
export function usePrefersReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
