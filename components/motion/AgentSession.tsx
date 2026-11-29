"use client";

import type { SessionLine } from "@/content/site";
import { cn } from "@/lib/cn";
import { easeOutExpo } from "@/lib/motion";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const LINE_GAP = 0.42;

/** Hold each frame, so the prompt appears to be typed. */
const typing = (chars: number) => (t: number) =>
  Math.min(1, Math.floor(t * chars) / chars);

/**
 * A terminal transcript that plays line by line once scrolled into view.
 * The markup never branches on motion preferences (hydration-safe); reduced
 * motion just drops the movement and keeps the fades.
 */
export function AgentSession({
  lines,
  title,
  branch,
  className
}: {
  lines: SessionLine[];
  title: string;
  branch: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const promptTime = 0.9;
  const delayFor = (i: number) => (i === 0 ? 0 : promptTime + i * LINE_GAP);

  return (
    <div
      ref={ref}
      className={cn(
        "overflow-hidden rounded-2xl border border-line bg-ink-2 font-mono text-[0.8125rem] leading-relaxed md:text-sm",
        className
      )}
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3 text-label text-muted">
        <span>{title}</span>
        <span className="inline-flex items-center gap-2">
          <span className="size-1.5 animate-pulse rounded-full bg-accent" />
          {branch}
        </span>
      </div>

      <ol className="space-y-1.5 px-5 py-5 md:px-6 md:py-6">
        {lines.map((line, i) => (
          <motion.li
            key={`${line.kind}-${line.text}`}
            data-reveal
            className={cn(
              "grid grid-cols-[1.25rem_1fr] items-baseline",
              line.kind === "detail" && "text-muted",
              line.kind === "prompt" && "mb-3"
            )}
            initial={{ opacity: 0, y: 6 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
            transition={{
              duration: 0.5,
              ease: easeOutExpo,
              delay: delayFor(i)
            }}
          >
            <Marker kind={line.kind} />
            {line.kind === "prompt" ? (
              <motion.span
                data-reveal
                className="text-bone"
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={
                  inView
                    ? { clipPath: "inset(0 0% 0 0)" }
                    : { clipPath: "inset(0 100% 0 0)" }
                }
                transition={{
                  duration: promptTime,
                  ease: typing(line.text.length)
                }}
              >
                {line.text}
              </motion.span>
            ) : (
              <span className="break-words">
                <LineText line={line} />
                {i === lines.length - 1 && <Caret />}
              </span>
            )}
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

function LineText({ line }: { line: SessionLine }) {
  if (line.kind !== "tool") {
    return (
      <span className={line.kind === "done" ? "text-accent" : undefined}>
        {line.text}
      </span>
    );
  }
  // "Read path/to/file" → the tool name reads brighter than its arguments.
  const [tool, ...args] = line.text.split(" ");
  return (
    <>
      <span className="font-medium text-bone">{tool}</span>{" "}
      <span className="text-muted">{args.join(" ")}</span>
    </>
  );
}

function Marker({ kind }: { kind: SessionLine["kind"] }) {
  if (kind === "prompt") return <span className="text-accent">›</span>;
  if (kind === "detail")
    return (
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-2 w-2.5 -translate-y-1 border-b border-l border-muted-dark"
      />
    );
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block size-1.5 -translate-y-px rounded-full",
        kind === "done" ? "bg-accent" : "bg-bone"
      )}
    />
  );
}

function Caret() {
  return (
    <span
      aria-hidden="true"
      className="ml-1 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] animate-[blink_1.1s_steps(1)_infinite] bg-accent"
    />
  );
}
