import { Marquee } from "@/components/motion/Marquee";
import { allSkills } from "@/content/site";

export function Toolkit() {
  return (
    <section
      aria-label="Toolkit"
      className="border-y border-line py-8 md:py-12"
    >
      <p className="sr-only">Tools I work with: {allSkills.join(", ")}.</p>
      <div aria-hidden="true">
        <Marquee
          items={allSkills}
          baseVelocity={1.2}
          className="text-headline font-semibold"
        />
      </div>
    </section>
  );
}
