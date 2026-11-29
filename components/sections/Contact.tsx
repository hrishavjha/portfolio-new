import { Magnetic } from "@/components/motion/Magnetic";
import { RevealText } from "@/components/motion/RevealText";
import { Arrow } from "@/components/ui/Arrow";
import { BackToTop } from "@/components/ui/BackToTop";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { LocalTime } from "@/components/ui/LocalTime";
import { RollText } from "@/components/ui/RollText";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site } from "@/content/site";

/**
 * The footer is pinned behind the page and revealed as the last section
 * scrolls away (clip-path keeps the fixed layer inside this box).
 */
export function Contact() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      aria-labelledby="contact-title"
      className="relative h-svh min-h-[44rem]"
      style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
    >
      <div className="fixed bottom-0 left-0 flex h-svh min-h-[44rem] w-full flex-col justify-between bg-bone gutter pt-24 pb-6 text-ink md:pt-28 md:pb-8">
        <SectionHeader
          index="05"
          label="Contact"
          tone="light"
          aside={
            <>
              Local time <LocalTime />
            </>
          }
        />

        <div>
          <p className="max-w-md text-lede text-muted-dark">
            Have a project in mind, a role to talk about, or just want to say
            hi? My inbox is always open.
          </p>
          <RevealText
            as="h2"
            id="contact-title"
            text="Let’s _talk._"
            by="char"
            className="mt-6 text-[clamp(4.5rem,15vw,17rem)] leading-[0.85] font-semibold tracking-[-0.06em]"
          />
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 md:mt-14">
            <Magnetic>
              <CopyEmail />
            </Magnetic>
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-2 text-label"
            >
              <RollText>Write an email</RollText>
              <Arrow className="size-4 text-accent transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
            </a>
          </div>
        </div>

        <div className="grid gap-6 border-t border-line-dark pt-5 text-label md:grid-cols-12">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 md:col-span-6">
            {site.socials.map(social => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5"
                >
                  <RollText>{social.label}</RollText>
                  <Arrow className="size-3 transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
                </a>
              </li>
            ))}
          </ul>
          <p className="flex flex-wrap gap-x-5 gap-y-2 text-muted-dark md:col-span-3">
            <span>
              © {year} {site.name}
            </span>
            {/* A plain-text version of this site for AI agents. */}
            <a href="/llms.txt" className="transition-colors hover:text-ink">
              llms.txt
            </a>
          </p>
          <div className="md:col-span-3 md:text-right">
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
