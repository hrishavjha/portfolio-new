"use client";

import { site } from "@/content/site";
import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: site.timeZone
});

function subscribe(callback: () => void) {
  const id = setInterval(callback, 1000);
  return () => clearInterval(id);
}

/** Live clock in the site owner's time zone. */
export function LocalTime({ className }: { className?: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () => formatter.format(new Date()),
    () => "--:--"
  );

  return (
    <time className={className} suppressHydrationWarning>
      {time} {site.timeZoneLabel}
    </time>
  );
}
