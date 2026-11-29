"use client";

import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { useEffect, useState } from "react";

/** Big pill that copies the email address, falling back to `mailto:`. */
export function CopyEmail({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "group relative inline-flex items-center gap-4 rounded-full bg-ink py-4 pr-4 pl-6 text-base text-bone transition-colors duration-500 sm:gap-6 sm:py-5 sm:pr-5 sm:pl-8 sm:text-xl md:text-2xl",
        "hover:bg-accent hover:text-ink",
        className
      )}
    >
      <span className="tracking-tight">{site.email}</span>
      <span
        className={cn(
          "inline-flex min-w-[6.5rem] items-center justify-center gap-2 rounded-full px-4 py-2.5 text-label transition-colors duration-500",
          copied
            ? "bg-accent text-ink group-hover:bg-ink group-hover:text-bone"
            : "bg-ink-3 text-bone group-hover:bg-ink group-hover:text-bone"
        )}
      >
        {copied ? "Copied ✓" : "Copy"}
      </span>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </button>
  );
}
