# hrishavkumar.com

Personal portfolio of Hrishav Kumar, a senior software engineer building fast,
considered interfaces.

Built with Next.js 16 (App Router, React Compiler), React 19, TypeScript,
Tailwind CSS 4, Motion and Lenis.

## Getting started

Node and Yarn are pinned with [Volta](https://volta.sh) in `package.json`.

```bash
yarn install
yarn dev        # http://localhost:3000
```

| Script           | What it does                         |
| ---------------- | ------------------------------------ |
| `yarn dev`       | Start the dev server (Turbopack)     |
| `yarn build`     | Production build                     |
| `yarn start`     | Serve the production build           |
| `yarn lint`      | ESLint (flat config)                 |
| `yarn typecheck` | `tsc --noEmit`                       |
| `yarn format`    | Prettier, including Tailwind sorting |

## Editing content

All copy lives in [`content/site.ts`](content/site.ts): name, roles, about text,
projects, experience, skills and social links. Project screenshots go in
`public/work/`.

## Structure

```
app/          routes, metadata, OG image, sitemap, robots, 404
components/
  layout/     navbar and mobile menu
  sections/   hero, about, work, toolkit, experience, contact
  motion/     preloader, cursor, text reveals, marquee, magnetic
  providers/  smooth scroll, intro state
  ui/         logo, links, small building blocks
content/      site copy and data
lib/          hooks and helpers
```

## Environment

| Variable                       | Purpose                      |
| ------------------------------ | ---------------------------- |
| `NEXT_PUBLIC_GOOGLE_ANALYTICS` | Optional Google Analytics ID |
