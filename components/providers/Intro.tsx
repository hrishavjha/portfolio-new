"use client";

import { Preloader } from "@/components/motion/Preloader";
import { useLenis } from "lenis/react";
import { AnimatePresence } from "motion/react";
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode
} from "react";

export const INTRO_STORAGE_KEY = "hk:intro-seen";

/**
 * Runs before first paint (inlined in <head>). Decides whether the intro
 * should play so repeat visitors and reduced-motion users never see a flash
 * of the preloader.
 */
export const introScript = `(function(){var d=document.documentElement;try{var r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;var s=sessionStorage.getItem("${INTRO_STORAGE_KEY}");d.dataset.intro=r||s?"skip":"play"}catch(e){d.dataset.intro="skip"}})();`;

type IntroState = {
  /** True once the preloader has started revealing the page. */
  ready: boolean;
};

const IntroContext = createContext<IntroState>({ ready: false });

export function useIntro() {
  return use(IntroContext);
}

const noopSubscribe = () => () => {};
const getShouldSkip = () => document.documentElement.dataset.intro !== "play";
const getServerShouldSkip = () => false;

export function IntroProvider({ children }: { children: ReactNode }) {
  const skip = useSyncExternalStore(
    noopSubscribe,
    getShouldSkip,
    getServerShouldSkip
  );
  const [finished, setFinished] = useState(false);
  const ready = skip || finished;
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    if (ready) lenis.start();
    else lenis.stop();
  }, [lenis, ready]);

  const handleComplete = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Storage can be unavailable (private mode); the intro just replays.
    }
    document.documentElement.dataset.intro = "done";
    setFinished(true);
  }, []);

  return (
    <IntroContext value={{ ready }}>
      {children}
      <AnimatePresence>
        {!ready && <Preloader key="preloader" onComplete={handleComplete} />}
      </AnimatePresence>
    </IntroContext>
  );
}
