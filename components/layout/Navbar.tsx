"use client";

import { MenuOverlay } from "@/components/layout/MenuOverlay";
import { useIntro } from "@/components/providers/Intro";
import { HashLink } from "@/components/ui/HashLink";
import { Logo } from "@/components/ui/Logo";
import { RollText } from "@/components/ui/RollText";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { easeOutExpo } from "@/lib/motion";
import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * The header blends with `difference`, which turns the orange full stop blue
 * over the bone footer. This tracks when the header sits over the footer so
 * the dot can switch to the colour that blends back to orange.
 */
function useOverFooter(header: RefObject<HTMLElement | null>, path: string) {
  const [over, setOver] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("contact");
    const el = header.current;
    if (!footer || !el) return;
    // offsetHeight ignores the slide-in transform, unlike getBoundingClientRect.
    const check = () =>
      setOver(footer.getBoundingClientRect().top <= el.offsetHeight / 2);
    const frame = requestAnimationFrame(check);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      setOver(false);
    };
  }, [header, path]);

  return over;
}

export function Navbar() {
  const { ready } = useIntro();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const overFooter = useOverFooter(header, pathname);
  const onHome = pathname === "/";
  const hrefFor = (hash: string) => (onHome ? hash : `/${hash}`);

  return (
    <>
      <motion.header
        ref={header}
        className="fixed inset-x-0 top-0 z-50 gutter text-bone mix-blend-difference"
        initial={{ y: "-100%" }}
        animate={{ y: ready ? "0%" : "-100%" }}
        transition={{ duration: 1, ease: easeOutExpo, delay: 0.5 }}
      >
        <div className="flex items-center justify-between py-5 md:py-6">
          <HashLink
            href={hrefFor("#top")}
            className="group flex items-center gap-3"
            aria-label={`${site.name}, back to top`}
          >
            <Logo
              className={cn(
                "h-6",
                // #0091c7 over bone (#edebe6) blends to ≈ the accent.
                overFooter && !open && "[--logo-dot:#0091c7]"
              )}
            />
            <span className="hidden text-label sm:inline-flex">
              <RollText>{site.name}</RollText>
            </span>
          </HashLink>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-8 text-label lg:gap-10">
              {site.nav.map((item, i) => (
                <li key={item.href}>
                  <HashLink
                    href={hrefFor(item.href)}
                    className="group inline-flex items-baseline gap-1.5"
                  >
                    <span className="text-muted">0{i + 1}</span>
                    <RollText>{item.label}</RollText>
                  </HashLink>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="group inline-flex items-center gap-3 text-label md:hidden"
            aria-expanded={open}
            aria-controls="menu-overlay"
            onClick={() => setOpen(value => !value)}
          >
            <RollText>{open ? "Close" : "Menu"}</RollText>
            <span className="relative block h-2 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 h-px w-full bg-bone transition-transform duration-500 ${
                  open ? "top-1 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-bone transition-transform duration-500 ${
                  open ? "top-1 -rotate-45" : "top-2"
                }`}
              />
            </span>
          </button>
        </div>
      </motion.header>

      <MenuOverlay
        open={open}
        onClose={() => setOpen(false)}
        hrefFor={hrefFor}
      />
    </>
  );
}
