import { cn } from "@/lib/cn";

/** North-east arrow; rotate it with utility classes for other directions. */
export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
      className={cn("size-[1em] shrink-0", className)}
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}
