"use client";

import { Arrow } from "@/components/ui/Arrow";
import { site } from "@/content/site";
import { easeInOutQuart, easeOutExpo } from "@/lib/motion";
import { useLenis } from "lenis/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, type MouseEvent } from "react";

export function MenuOverlay({
  open,
  onClose,
  hrefFor
}: {
  open: boolean;
  onClose: () => void;
  hrefFor: (hash: string) => string;
}) {
  const lenis = useLenis();
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    firstLink.current?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
    };
  }, [open, lenis, onClose]);

  const navigate = (event: MouseEvent<HTMLAnchorElement>, hash: string) => {
    const href = hrefFor(hash);
    if (href !== hash) return; // Different page: let the router handle it.
    event.preventDefault();
    onClose();
    requestAnimationFrame(() => {
      if (lenis) {
        lenis.start();
        lenis.scrollTo(hash, { duration: 1.4 });
      } else {
        document.querySelector(hash)?.scrollIntoView();
      }
      history.replaceState(null, "", hash);
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-ink-2 gutter pt-28 pb-8 md:hidden"
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.8, ease: easeInOutQuart }}
        >
          <nav aria-label="Mobile">
            <ul className="border-b border-line">
              {site.nav.map((item, i) => (
                <li key={item.href} className="border-t border-line">
                  <a
                    ref={i === 0 ? firstLink : undefined}
                    href={hrefFor(item.href)}
                    onClick={event => navigate(event, item.href)}
                    className="flex items-baseline justify-between overflow-hidden py-4"
                  >
                    <motion.span
                      className="text-title font-medium"
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "110%" }}
                      transition={{
                        duration: 0.9,
                        ease: easeOutExpo,
                        delay: 0.25 + i * 0.06
                      }}
                    >
                      {item.label}
                    </motion.span>
                    <span className="text-label text-muted">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.5 }}
          >
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 text-lede"
            >
              {site.email}
              <Arrow className="text-accent" />
            </a>
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-label text-muted">
              {site.socials.map(social => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
