import { Arrow } from "@/components/ui/Arrow";
import { RollText } from "@/components/ui/RollText";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false }
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="flex min-h-svh flex-col justify-between gutter pt-28 pb-8"
    >
      <p className="border-t border-line pt-4 text-label text-muted">
        (404) Lost in the void
      </p>
      <div>
        <h1 className="text-display font-semibold">
          4<span className="accent-serif text-accent">0</span>4
        </h1>
        <p className="mt-8 max-w-md text-lede text-bone-2">
          This page drifted off somewhere. Let’s get you back to familiar
          ground.
        </p>
      </div>
      <Link
        href="/"
        className="group inline-flex items-center gap-2 self-start text-label"
      >
        <RollText>Back to home</RollText>
        <Arrow className="size-4 text-accent transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
      </Link>
    </main>
  );
}
