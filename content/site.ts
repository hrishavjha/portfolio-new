/**
 * Single source of truth for every piece of copy and data on the site.
 * Edit this file to update content — components only read from here.
 */

export type Social = {
  label: string;
  href: string;
  handle: string;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
  linkLabel: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
};

export type Role = {
  title: string;
  company: string;
  companyUrl: string;
  start: string;
  end: string;
};

export type Capability = {
  title: string;
  description: string;
};

export type SkillGroup = {
  name: string;
  items: string[];
};

export type ProcessStep = {
  title: string;
  description: string;
};

/** One line of the terminal transcript in the Process section. */
export type SessionLine = {
  kind: "prompt" | "tool" | "detail" | "done";
  text: string;
};

export const site = {
  name: "Hrishav Kumar",
  firstName: "Hrishav",
  lastName: "Kumar",
  url: "https://www.hrishavkumar.com",
  email: "jha2506@gmail.com",
  location: "India",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  twitter: "@techquakie",
  title: "Hrishav Kumar — Senior Software Engineer",
  description:
    "Senior Software Engineer based in India. I build AI-native products end to end, from agent workflows to the last pixel of the interface.",
  keywords: [
    "Hrishav Kumar",
    "Hrishav",
    "software engineer",
    "senior software engineer",
    "front-end engineer",
    "AI engineer",
    "AI-native products",
    "agentic development",
    "Claude Code",
    "TypeScript",
    "React",
    "Next.js",
    "India"
  ],

  /** Rotating words in the hero ("— developer", "— designer", …). */
  roles: ["developer", "designer", "agent builder", "gamer", "photographer"],

  hero: {
    tagline:
      "I build AI-native products end to end, from agent workflows to the last pixel of the interface."
  },

  about: {
    statement:
      "I build AI-native products and obsess over the details — the timing of a transition, the weight of a headline, the shape of a good prompt. I ship alongside AI agents every day. The speed is theirs; the taste, judgement and craft are still mine.",
    paragraphs: [
      "My love for code started back when PHP was king and HTML 4.01 set the rules of the web. Since then I’ve worked across the stack — from server-rendered pages to React micro-frontends, Java services, gRPC and GraphQL — alongside ambitious, talented people all over the world.",
      "Today I’m a Senior Software Engineer building AI-native products, from the agent experience to the systems behind it. Away from the keyboard you’ll usually find me sketching interfaces, deep in a game, or behind a camera."
    ],
    interests: ["Design", "Gaming", "Photography"]
  },

  projects: [
    {
      slug: "litmuschaos",
      title: "LitmusChaos",
      description:
        "Website for LitmusChaos, the CNCF-hosted open-source Chaos Engineering platform.",
      tags: ["Open source", "Website"],
      href: "https://litmuschaos.io/",
      linkLabel: "Visit site",
      image: "/work/litmuschaos.webp",
      imageWidth: 1920,
      imageHeight: 1080
    },
    {
      slug: "rhythmbox",
      title: "RhythmBox",
      description: "A Discord music bot that plays songs on demand.",
      tags: ["Discord bot", "JavaScript"],
      href: "https://github.com/hrishavjha/RhythmBox",
      linkLabel: "View repository",
      image: "/work/rhythmbox.webp",
      imageWidth: 1240,
      imageHeight: 635
    }
  ] satisfies Project[],

  experience: [
    {
      title: "Senior Software Engineer",
      company: "Harness",
      companyUrl: "https://www.harness.io/",
      start: "Mar 2022",
      end: "Present"
    }
  ] satisfies Role[],

  capabilities: [
    {
      title: "AI product engineering",
      description:
        "LLM-powered features that hold up in production: agent experiences, chat interfaces and the services behind them, designed so people can trust what the AI is doing."
    },
    {
      title: "Agentic development",
      description:
        "A workflow built around coding agents: Claude Code and Cursor wired into tickets, docs and the browser over MCP, with plans, reviews and verification in the loop."
    },
    {
      title: "Front-end & interface design",
      description:
        "Production-grade React and TypeScript, from micro-frontends and design systems to Next.js, taken from rough idea to polished UI in Figma."
    },
    {
      title: "Back-end & platform",
      description:
        "Java and Go services, gRPC and GraphQL APIs, and the Docker, Kubernetes and Helm needed to ship them."
    }
  ] satisfies Capability[],

  process: {
    title: "Built with _agents_, finished by _hand._",
    intro:
      "Coding agents are part of how I work every day. They move fast; I bring the context, the judgement and the taste, and every change is verified before it ships.",
    steps: [
      {
        title: "Context",
        description:
          "Every repo carries a CLAUDE.md with the house rules. Tickets, docs and designs flow in over MCP, so agents start informed."
      },
      {
        title: "Plan",
        description:
          "An agent drafts the plan; I pressure-test it until the edge cases are boring."
      },
      {
        title: "Build",
        description:
          "Agents write the first pass, often in parallel. I steer the architecture, the naming and the details that make it feel right."
      },
      {
        title: "Verify",
        description:
          "Types, tests and end-to-end runs, then a real browser driven over DevTools. Nothing ships on vibes."
      },
      {
        title: "Ship",
        description:
          "Multi-pass AI review, CI fixes and PR feedback handled in the loop. A human signs off on every merge."
      }
    ] satisfies ProcessStep[],
    /** A trimmed transcript from building this site. */
    session: [
      {
        kind: "prompt",
        text: "fix the clipped descenders in the toolkit marquee"
      },
      { kind: "tool", text: "Read components/motion/Marquee.tsx" },
      {
        kind: "detail",
        text: "overflow-hidden at line-height 0.9 crops the j and g"
      },
      { kind: "tool", text: "Edit Marquee.tsx (+5 −1)" },
      { kind: "detail", text: "clip the x-axis only, pad the line box" },
      { kind: "tool", text: "Bash yarn lint && yarn typecheck && yarn build" },
      { kind: "detail", text: "passed" },
      { kind: "tool", text: "chrome-devtools screenshot 1440×900" },
      { kind: "detail", text: "descenders visible, no console errors" },
      { kind: "done", text: "Ready for review · 1 file changed" }
    ] satisfies SessionLine[]
  },

  skills: [
    {
      name: "AI & agents",
      items: ["Claude Code", "Cursor", "MCP", "LLM APIs", "pgvector"]
    },
    {
      name: "Front-end",
      items: [
        "TypeScript",
        "React",
        "Next.js",
        "GraphQL",
        "TanStack Query",
        "Sass"
      ]
    },
    {
      name: "Back-end",
      items: ["Java", "Go", "Node.js", "gRPC", "MongoDB", "PostgreSQL", "Redis"]
    },
    {
      name: "Ship & design",
      items: ["Docker", "Kubernetes", "Helm", "Playwright", "Figma"]
    }
  ] satisfies SkillGroup[],

  socials: [
    {
      label: "GitHub",
      handle: "hrishavjha",
      href: "https://github.com/hrishavjha"
    },
    {
      label: "LinkedIn",
      handle: "hrishavjha",
      href: "https://www.linkedin.com/in/hrishavjha/"
    },
    {
      label: "Instagram",
      handle: "__hrishav__",
      href: "https://www.instagram.com/__hrishav__"
    },
    {
      label: "Facebook",
      handle: "jhahrishav",
      href: "https://www.facebook.com/jhahrishav"
    }
  ] satisfies Social[],

  nav: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" }
  ]
};

export const allSkills = site.skills.flatMap(group => group.items);
