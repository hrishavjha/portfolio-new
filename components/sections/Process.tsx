import { AgentSession } from "@/components/motion/AgentSession";
import { RevealText } from "@/components/motion/RevealText";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site } from "@/content/site";

export function Process() {
  const { title, intro, steps, session } = site.process;

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="gutter py-28 md:py-44"
    >
      <SectionHeader index="03" label="Process" aside="Human × agents" />

      <div className="mt-12 grid gap-14 md:mt-16 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-6 lg:col-span-5">
          <RevealText
            as="h2"
            id="process-title"
            text={title}
            className="text-headline font-semibold md:text-[clamp(2.75rem,6.4vw,8rem)]"
          />
          <p className="mt-8 max-w-md text-lede text-bone-2">{intro}</p>
        </div>

        <AgentSession
          lines={session}
          title="claude · ~/portfolio"
          branch="preview"
          className="self-start md:col-span-6 lg:col-span-6 lg:col-start-7"
        />
      </div>

      <ol className="mt-20 grid gap-x-6 sm:grid-cols-2 md:mt-28 lg:grid-cols-5">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="group border-t border-line pt-5 pb-12"
          >
            <span className="text-label text-muted transition-colors group-hover:text-accent">
              ({String(i + 1).padStart(2, "0")})
            </span>
            <p className="mt-8 text-2xl font-medium tracking-tight md:mt-12 md:text-3xl">
              {step.title}
            </p>
            <p className="mt-3 max-w-xs text-muted">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
