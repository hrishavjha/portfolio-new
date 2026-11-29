"use client";

import { RevealText } from "@/components/motion/RevealText";
import { RoleTicker } from "@/components/motion/RoleTicker";
import { useIntro } from "@/components/providers/Intro";
import { HashLink } from "@/components/ui/HashLink";
import { LocalTime } from "@/components/ui/LocalTime";
import { site } from "@/content/site";
import { useFinePointer } from "@/lib/hooks";
import { easeOutExpo } from "@/lib/motion";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from "motion/react";
import { useEffect, useRef } from "react";

const roleList = new Intl.ListFormat("en", { type: "conjunction" }).format(
  site.roles
);

const fadeUp = (ready: boolean, delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
  transition: { duration: 1.2, ease: easeOutExpo, delay }
});

export function Hero() {
  const { ready } = useIntro();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "38%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const [first, last] = [site.firstName, site.lastName];

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate flex min-h-svh flex-col justify-between overflow-hidden gutter pt-24 pb-6 md:pt-28 md:pb-8"
    >
      <Orb />

      <motion.div
        className="grid grid-cols-2 gap-y-2 text-label text-muted md:grid-cols-12"
        style={{ opacity: fade }}
      >
        <motion.p className="md:col-span-3" {...fadeUp(ready, 0.6)}>
          Based in {site.location}
        </motion.p>
        <motion.p
          className="text-right md:col-span-3 md:text-left"
          {...fadeUp(ready, 0.68)}
        >
          Currently
          <br />
          <span className="text-bone">{site.experience[0]?.title}</span>
        </motion.p>
        <motion.p className="md:col-span-3" {...fadeUp(ready, 0.76)}>
          Local time
          <br />
          <LocalTime className="text-bone" />
        </motion.p>
        <motion.p className="text-right md:col-span-3" {...fadeUp(ready, 0.84)}>
          Say hello
          <br />
          <a
            href={`mailto:${site.email}`}
            className="text-bone transition-colors hover:text-accent"
          >
            {site.email}
          </a>
        </motion.p>
      </motion.div>

      <motion.div
        className="relative my-16 md:my-0"
        style={{ y: nameY, opacity: fade }}
      >
        <h1 className="text-display font-semibold">
          <RevealText
            text={first}
            by="char"
            play={ready}
            delay={0.05}
            className="block"
          />
          <RevealText
            text={last}
            by="char"
            play={ready}
            delay={0.25}
            className="block"
          />
        </h1>
        <motion.p
          className="mt-4 accent-serif text-[clamp(2.25rem,5.6vw,6.5rem)] leading-none text-accent md:absolute md:right-0 md:bottom-[0.08em] md:mt-0"
          {...fadeUp(ready, 0.7)}
        >
          <span className="sr-only">Also a {roleList}.</span>
          <RoleTicker
            words={site.roles}
            prefix="— "
            play={ready}
            className="justify-items-start md:justify-items-end"
          />
        </motion.p>
      </motion.div>

      <div className="grid items-end gap-8 md:grid-cols-12">
        <motion.p
          className="max-w-md text-lede text-bone-2 md:col-span-6 lg:col-span-5"
          {...fadeUp(ready, 0.9)}
        >
          {site.hero.tagline}
        </motion.p>
        <motion.div
          className="flex md:col-span-3 md:col-start-10 md:justify-end"
          {...fadeUp(ready, 1)}
        >
          <HashLink
            href="#about"
            className="group inline-flex items-center gap-4 text-label text-muted transition-colors hover:text-bone"
          >
            Scroll to explore
            <span className="relative block h-10 w-px overflow-hidden bg-line">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2s_var(--ease-in-out-quart)_infinite] bg-accent" />
            </span>
          </HashLink>
        </motion.div>
      </div>
    </section>
  );
}

/** A soft accent glow that trails the pointer across the hero. */
function Orb() {
  const finePointer = useFinePointer();
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 40, damping: 20, mass: 1 });
  const springY = useSpring(y, { stiffness: 40, damping: 20, mass: 1 });
  const follow = finePointer && !reduceMotion;

  useEffect(() => {
    const place = () => {
      x.set(window.innerWidth * 0.72);
      y.set(window.innerHeight * 0.62);
    };
    place();
    if (!follow) return;
    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY + window.scrollY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [follow, x, y]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 -z-10"
      style={{ x: springX, y: springY }}
    >
      <div className="size-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(255_90_31/0.32)_0%,rgb(255_90_31/0.08)_40%,transparent_68%)] blur-2xl" />
    </motion.div>
  );
}
