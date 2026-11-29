import { RevealText } from "@/components/motion/RevealText";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site } from "@/content/site";

export function About() {
  const { statement, paragraphs, interests } = site.about;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="gutter py-28 md:py-44"
    >
      <SectionHeader index="01" label="About" aside="Who I am" />

      <h2 id="about-title" className="sr-only">
        About me
      </h2>
      <ScrollReveal
        text={statement}
        className="mt-14 indent-[12%] text-statement font-medium md:mt-24 md:w-[88%] md:indent-[25%] xl:w-[80%]"
      />

      <div className="mt-20 grid gap-12 md:mt-32 md:grid-cols-12 md:gap-6">
        <p className="text-label text-muted md:col-span-3">Background</p>

        <div className="space-y-6 text-lede text-bone-2 md:col-span-6 lg:col-span-5">
          {paragraphs.map(paragraph => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>

        <div className="md:col-span-3 md:col-start-10">
          <p className="text-label text-muted">Off the clock</p>
          <ul className="mt-4 border-t border-line">
            {interests.map((interest, i) => (
              <li
                key={interest}
                className="flex items-baseline justify-between border-b border-line py-3"
              >
                <RevealText
                  text={interest}
                  className="text-2xl tracking-tight"
                  delay={i * 0.08}
                />
                <span className="text-label text-muted">0{i + 1}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
