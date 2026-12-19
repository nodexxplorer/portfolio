# NodeXplorer

Portfolio site for Fortune Divinewill. Next.js (App Router) + TypeScript + plain CSS.
No Tailwind, no Bootstrap, no animation or UI libraries. Runtime dependencies: `next`, `react`, `react-dom`.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck  # TypeScript check
```

Deploy to Vercel by importing the repo. No settings are needed.

## Where things are

| Path | What it holds |
| --- | --- |
| `lib/content.ts` | All copy: projects, services, stack, timeline, terminal lines, contact details |
| `app/` | Routes: `/`, `/work`, `/work/[slug]`, `/about`, `/services`, `/contact` |
| `components/` | Header, hero, marquee, profile sidebar, work rows, accordion, forms |
| `styles/tokens.css` | Colours (dark and light) and sizes |
| `styles/base.css` | Reset, focus styles, reduced-motion rule |
| `styles/layout.css` | Page width, header, footer, home layout |
| `styles/components.css` | Component styles and animations |
| `styles/pages.css` | Page-specific styles and responsive rules |
| `public/` | `logo.png`, `portrait.jpg`, and project images |

## Add screenshots to a project

1. Put the files in `public/projects/<slug>/`, for example `public/projects/aces-zone/hero.jpg`.
2. In `lib/content.ts`, on that project, set:

```ts
hero: "/projects/aces-zone/hero.jpg",
screenshots: ["/projects/aces-zone/1.jpg", "/projects/aces-zone/2.jpg"],
```

Empty slots show a labelled placeholder until you do. Blur the student ID in the ACES screenshot first.

## Fill in a case study

Each project in `lib/content.ts` accepts `challenge`, `approach` and `outcome` text, extra `details` (Role, Year, Stack) and `links`. Anything left empty is hidden on the page.

## Add a project

Add one object to the `projects` array in `lib/content.ts`. The work list, the filters, the case-study page and the "next project" link all update from it.

## Theme

Dark is the default. The toggle saves the choice in `localStorage`, and a small script in `app/layout.tsx` applies it before first paint so the page does not flash.
