"use client";

import { RevealText } from "@/components/motion/RevealText";
import { Arrow } from "@/components/ui/Arrow";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site } from "@/content/site";
import { easeInOutQuart, easeOutExpo } from "@/lib/motion";
import { motion, useMotionValue, useSpring } from "motion/react";
import Image from "next/image";
import { useState, type PointerEvent } from "react";

const githubUrl = site.socials.find(s => s.label === "GitHub")?.href;

export function Work() {
  const projects = site.projects;
  const [active, setActive] = useState<number | null>(null);
  const [lastActive, setLastActive] = useState(0);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 });

  const onPointerMove = (event: PointerEvent) => {
    x.set(event.clientX);
    y.set(event.clientY);
  };

  const enter = (index: number) => {
    setActive(index);
    setLastActive(index);
  };

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="gutter py-28 md:py-44"
    >
      <SectionHeader
        index="02"
        label="Selected work"
        aside={`(${String(projects.length).padStart(2, "0")}) Projects`}
      />

      <RevealText
        as="h2"
        id="work-title"
        text="Selected _work_"
        className="mt-12 text-headline font-semibold md:mt-16"
      />

      <ul
        className="work-list mt-14 border-b border-line md:mt-24"
        onPointerMove={onPointerMove}
        onPointerLeave={() => setActive(null)}
      >
        {projects.map((project, i) => (
          <li
            key={project.slug}
            className="work-row border-t border-line transition-opacity duration-500"
          >
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="view"
              data-cursor-label={
                project.href.includes("github") ? "Code" : "Visit"
              }
              onPointerEnter={() => enter(i)}
              className="group grid grid-cols-12 gap-x-4 gap-y-6 py-10 md:items-center md:py-14"
            >
              <span className="col-span-2 pt-3 text-label text-muted md:col-span-1 md:self-start">
                0{i + 1}
              </span>

              <div className="col-span-10 md:col-span-6">
                <h3 className="text-title font-semibold transition-transform duration-700 ease-out-expo md:group-hover:translate-x-6">
                  {project.title}
                </h3>
                <p className="mt-4 max-w-md text-base text-muted md:text-lg">
                  {project.description}
                </p>
              </div>

              <div className="relative col-span-10 col-start-3 aspect-[16/9] overflow-hidden rounded-sm pointer-fine:hidden">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 85vw"
                  className="object-cover object-top"
                />
              </div>

              <ul className="col-span-10 col-start-3 flex flex-wrap gap-2 md:col-span-3 md:col-start-auto md:justify-end">
                {project.tags.map(tag => (
                  <li
                    key={tag}
                    className="rounded-full border border-line px-3 py-1.5 text-label text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <span className="col-span-10 col-start-3 inline-flex items-center gap-2 text-label md:col-span-2 md:col-start-auto md:justify-end">
                {project.linkLabel}
                <Arrow className="size-4 text-accent transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
              </span>
            </a>
          </li>
        ))}

        {githubUrl && (
          <li className="work-row border-t border-line transition-opacity duration-500">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-12 items-center gap-4 py-8 md:py-10"
            >
              <span className="col-span-2 text-label text-muted md:col-span-1">
                0{projects.length + 1}
              </span>
              <span className="col-span-8 accent-serif text-3xl text-muted transition-colors duration-500 group-hover:text-bone md:col-span-9 md:text-5xl">
                More experiments on GitHub
              </span>
              <span className="col-span-2 flex justify-end">
                <Arrow className="size-6 text-accent transition-transform duration-500 ease-out-expo group-hover:rotate-45 md:size-8" />
              </span>
            </a>
          </li>
        )}
      </ul>

      {/* Floating preview that trails the pointer on desktop. */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-30 hidden pointer-fine:block"
        style={{ x: springX, y: springY }}
      >
        <motion.div
          className="relative -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-sm bg-ink-3"
          style={{ width: "min(30vw, 28rem)", aspectRatio: "16 / 10" }}
          initial={{ scale: 0, opacity: 0 }}
          animate={
            active === null
              ? { scale: 0.4, opacity: 0 }
              : { scale: 1, opacity: 1 }
          }
          transition={{ duration: 0.5, ease: easeOutExpo }}
        >
          <motion.div
            className="h-full"
            animate={{ y: `${-lastActive * 100}%` }}
            transition={{ duration: 0.7, ease: easeInOutQuart }}
          >
            {projects.map(project => (
              <div key={project.slug} className="relative h-full w-full">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="28rem"
                  className="object-cover object-top"
                />
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
