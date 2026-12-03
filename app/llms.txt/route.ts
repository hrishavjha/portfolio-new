import { site } from "@/content/site";

export const dynamic = "force-static";

const plain = (text: string) => text.replace(/_/g, "");

/**
 * The site as Markdown for LLMs and agents (https://llmstxt.org), generated
 * from the same content as the pages so it never drifts.
 */
function render() {
  const { about, process } = site;
  const role = site.experience[0];

  return [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `- Location: ${site.location}`,
    role && `- Currently: ${role.title}`,
    `- Email: ${site.email}`,
    `- Website: ${site.url}`,
    "",
    "## About",
    about.statement,
    "",
    ...about.paragraphs.flatMap(p => [p, ""]),
    "## How I work",
    plain(process.title),
    "",
    process.intro,
    "",
    ...process.steps.map(
      (s, i) => `${i + 1}. **${s.title}**: ${s.description}`
    ),
    "",
    "## Capabilities",
    ...site.capabilities.map(c => `- **${c.title}**: ${c.description}`),
    "",
    "## Toolkit",
    ...site.skills.map(g => `- ${g.name}: ${g.items.join(", ")}`),
    "",
    "## Experience",
    ...site.experience.map(
      r =>
        `- ${r.title}, ${r.companyUrl ? `[${r.company}](${r.companyUrl})` : r.company} (${r.start} - ${r.end})`
    ),
    "",
    "## Work",
    ...site.projects.map(p => `- [${p.title}](${p.href}): ${p.description}`),
    "",
    "## Elsewhere",
    ...site.socials.map(s => `- [${s.label}](${s.href})`),
    ""
  ]
    .filter(line => line !== undefined)
    .join("\n");
}

export function GET() {
  return new Response(render(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}
