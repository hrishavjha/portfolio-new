/**
 * Single source of truth for every piece of copy and data on the site.
 * Edit this file to update content. Components only read from here.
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
  /** Link the company once, on the newest role. */
  companyUrl?: string;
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
  title: "Hrishav Kumar | Senior Software Engineer",
  description:
    "Senior Software Engineer in India. I build AI products, from the agent logic behind them to the interface on top.",
  keywords: [
    "Hrishav Kumar",
    "Hrishav",
    "software engineer",
    "senior software engineer",
    "front-end engineer",
    "AI engineer",
    "AI products",
    "agentic development",
    "Claude Code",
    "TypeScript",
    "React",
    "Next.js",
    "India"
  ],

  /** Rotating words in the hero ("/ developer", "/ designer", ...). */
  roles: ["developer", "designer", "agent builder", "gamer", "photographer"],

  hero: {
    tagline:
      "I build AI products, from the agent logic behind them to the interface on top."
  },

  about: {
    statement:
      "I build AI products and I care about the small things, like how a transition feels or how a prompt is worded. Coding agents write a lot of my first drafts these days, but the decisions are still mine.",
    paragraphs: [
      "I started coding back when PHP was everywhere and HTML 4.01 was the standard. Since then I've worked across the stack: server-rendered pages, React micro-frontends, Java services, gRPC and GraphQL, with some great people around the world.",
      "These days I'm a Senior Software Engineer building AI products, from the agent experience to the services behind it. Outside of work I sketch interfaces, play games and take photos."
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
      start: "Apr 2026",
      end: "Present"
    },
    {
      title: "Software Engineer II",
      company: "Harness",
      start: "May 2024",
      end: "Apr 2026"
    },
    {
      title: "Software Engineer",
      company: "Harness",
      start: "Apr 2022",
      end: "May 2024"
    },
    {
      title: "Software Engineer (Intern)",
      company: "ChaosNative",
      start: "Apr 2021",
      end: "Mar 2022"
    }
  ] satisfies Role[],

  capabilities: [
    {
      title: "AI product engineering",
      description:
        "LLM features that work in production: agent experiences, chat interfaces and the services behind them. People should be able to tell what the AI is doing."
    },
    {
      title: "Agentic development",
      description:
        "I work with coding agents like Claude Code and Cursor, connected to tickets, docs and the browser through MCP. Plans, reviews and checks stay in the loop."
    },
    {
      title: "Front-end & interface design",
      description:
        "React and TypeScript in production, from micro-frontends and design systems to Next.js sites. I also design in Figma, so I can take a rough idea all the way to the UI."
    },
    {
      title: "Back-end & platform",
      description:
        "Java and Go services, gRPC and GraphQL APIs, and the Docker, Kubernetes and Helm setup to ship them."
    }
  ] satisfies Capability[],

  process: {
    title: "How I build with _agents._",
    intro:
      "I use coding agents every day. They are fast, so I give them context, make the decisions, and check everything before it ships.",
    steps: [
      {
        title: "Context",
        description:
          "Each repo has a CLAUDE.md with the house rules. Tickets, docs and designs reach the agent over MCP, so it doesn't start blind."
      },
      {
        title: "Plan",
        description:
          "The agent drafts a plan and I poke holes in it until the edge cases are covered."
      },
      {
        title: "Build",
        description:
          "Agents write a first pass, sometimes several in parallel. I steer the structure, the naming and the details."
      },
      {
        title: "Verify",
        description:
          "Types, tests and end-to-end runs, then I check it in a real browser over DevTools. If I haven't seen it work, it isn't done."
      },
      {
        title: "Ship",
        description:
          "AI reviews the PR in a few passes, I fix CI and address feedback, and a person approves every merge."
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
      { kind: "tool", text: "Edit Marquee.tsx (+5 -1)" },
      { kind: "detail", text: "clip the x-axis only, pad the line box" },
      { kind: "tool", text: "Bash yarn lint && yarn typecheck && yarn build" },
      { kind: "detail", text: "passed" },
      { kind: "tool", text: "chrome-devtools screenshot 1440×900" },
      { kind: "detail", text: "descenders visible, no console errors" },
      { kind: "done", text: "Ready for review, 1 file changed" }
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
