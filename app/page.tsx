import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Toolkit } from "@/components/sections/Toolkit";
import { Work } from "@/components/sections/Work";
import { site } from "@/content/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: site.experience[0]?.title,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  sameAs: site.socials.map(social => social.href)
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c")
        }}
      />
      <main id="main" className="relative z-10 bg-ink">
        <Hero />
        <About />
        <Work />
        <Process />
        <Toolkit />
        <Experience />
      </main>
      <Contact />
    </>
  );
}
