import { cn } from "@/lib/cn";

/**
 * Text that rolls up to reveal an identical copy on hover. The hover trigger
 * is the nearest `.group` ancestor (or the element itself).
 */
export function RollText({
  children,
  className
}: {
  children: string;
  className?: string;
}) {
  return (
    <span className={cn("roll", className)}>
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}
