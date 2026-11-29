"use client";

import { useLenis } from "lenis/react";
import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

type HashLinkProps = Omit<ComponentProps<"a">, "href"> & { href: string };

/**
 * Same-page `#hash` links glide there with Lenis. Anything else (e.g. `/#work`
 * from the 404 page) falls through to a regular Next.js link.
 */
export function HashLink({ href, onClick, ...props }: HashLinkProps) {
  const lenis = useLenis();

  if (!href.startsWith("#")) {
    return <Link href={href} onClick={onClick} {...props} />;
  }

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || !lenis) return;
    event.preventDefault();
    lenis.scrollTo(href === "#top" ? 0 : href, { duration: 1.4 });
    history.replaceState(null, "", href === "#top" ? " " : href);
  };

  return <a href={href} onClick={handleClick} {...props} />;
}
