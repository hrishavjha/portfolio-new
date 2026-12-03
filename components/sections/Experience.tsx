import { RevealText } from "@/components/motion/RevealText";
import { Arrow } from "@/components/ui/Arrow";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site } from "@/content/site";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="gutter py-28 md:py-44"
    >
      <SectionHeader index="04" label="Experience" aside="Roles & skills" />

      <div className="mt-12 grid gap-16 md:mt-16 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <RevealText
              as="h2"
              id="experience-title"
              text="Experience & _craft_"
              // Sized to the 5-column rail so “Experience” never crosses it.
              className="text-headline font-semibold md:text-[clamp(2.75rem,6.8vw,8.5rem)]"
            />
            <p className="mt-8 max-w-sm text-lg text-muted">
              Front-end at heart, but comfortable across the whole stack.
            </p>
          </div>
        </div>

        <div className="md:col-span-7">
          <h3 className="text-label text-muted">Experience</h3>
          <ol className="mt-5 border-t border-line">
            {site.experience.map(role => (
              <li
                key={`${role.company}-${role.start}`}
                className="grid gap-3 border-b border-line py-8 sm:grid-cols-7 sm:items-baseline sm:gap-6"
              >
                <p className="text-label text-muted sm:col-span-2">
                  {role.start} - {role.end}
                </p>
                <div className="sm:col-span-5">
                  <p className="text-3xl font-medium tracking-tight md:text-4xl">
                    {role.title}
                  </p>
                  {role.companyUrl ? (
                    <a
                      href={role.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-2 inline-flex items-center gap-2 text-lg text-bone-2 transition-colors hover:text-accent"
                    >
                      {role.company}
                      <Arrow className="size-4 transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
                    </a>
                  ) : (
                    <p className="mt-2 text-lg text-bone-2">{role.company}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <h3 className="mt-20 text-label text-muted md:mt-28">Capabilities</h3>
          <ol className="mt-5 border-t border-line">
            {site.capabilities.map((capability, i) => (
              <li
                key={capability.title}
                className="group grid gap-3 border-b border-line py-8 sm:grid-cols-7 sm:gap-6"
              >
                <span className="text-label text-muted sm:col-span-2">
                  ({String(i + 1).padStart(2, "0")})
                </span>
                <div className="sm:col-span-5">
                  <p className="text-2xl font-medium tracking-tight md:text-3xl">
                    {capability.title}
                  </p>
                  <p className="mt-3 max-w-md text-muted">
                    {capability.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <h3 className="mt-20 text-label text-muted md:mt-28">Toolkit</h3>
          <div className="mt-5 grid gap-10 border-t border-line pt-8 sm:grid-cols-2 xl:grid-cols-4">
            {site.skills.map(group => (
              <div key={group.name}>
                <p className="text-label text-accent">{group.name}</p>
                <ul className="mt-4 space-y-1.5 text-lg">
                  {group.items.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
