# Portfolio

My personal portfolio site, built with **React**, **TypeScript** and **Vite**.

🔗 **Live:** [manutvv.github.io/portfolio](https://manutvv.github.io/portfolio/)

![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)

## What's on it

| Project | What it is |
|---|---|
| **Route planning map** | Multi-stop routing with an Express API and a React + Leaflet map, built during my internship at CoreOrient |
| **Agreed** | Contract app where everyone signs from their own phone, with tamper checks. [Code](https://github.com/Manutvv/agreed) |
| **Hani Beauty & Hair** | Website and booking/review backend for a hair salon in Helsinki |
| **Jarvis** | An always-on voice assistant for my laptop: wake word, speech-to-text, AI agent, spoken replies |
| **Abstract** | A landing page in plain HTML and CSS (school project), [live here](https://manutvv.github.io/portfolio/projects/abstract/) |

## How it works

```
src/data/projects.ts  ──►  App.tsx  ──►  ProjectCard × 5, Skills, Contact
  (typed content)          (layout)       (render the data)
```

- **Content is data.** Every project is an object in `src/data/projects.ts` that has to match the `Project` type (title, tagline, highlights, tech stack, optional links). TypeScript refuses to build if a project is missing a field, so a broken card can't be published by accident.
- **Components render the data.** `App.tsx` maps over the project list and renders one `ProjectCard` per project. Adding a project never needs new HTML, just a new object in the list.
- **One page, anchor navigation.** The header links jump to `#projects`, `#skills` and `#contact`, with smooth scrolling. The header is `position: sticky`, so it stays visible while you scroll.
- **Styling.** Plain CSS in `src/styles.css`. Colours, spacing and widths are CSS variables in `:root`, so the whole look can be changed in one place. The project grid uses `grid-template-columns: repeat(auto-fit, minmax(...))`, which drops from two columns to one on narrow screens without extra code. Animations are turned off for users who have "reduce motion" on.
- **Build.** Vite compiles the TypeScript and JSX and bundles everything into a few static files in `dist/`. `base: "/portfolio/"` in `vite.config.ts` makes every link work under the `/portfolio/` path that GitHub Pages uses.
- **Hosting.** `npm run deploy` builds the site and pushes `dist/` to the `gh-pages` branch, and GitHub Pages serves that branch. A `.nojekyll` file tells GitHub to serve the files as they are.
- **The old Abstract page.** Files in `public/` are copied into the build unchanged, so the older plain HTML school project still works at its original address.

## Project structure

```
src/
├── data/projects.ts      # All project and skill content, typed with a Project type
├── components/           # Header, Hero, ProjectCard, Skills, Contact
├── App.tsx               # Page layout
└── styles.css            # Styles (colours are CSS variables at the top)
public/
└── projects/abstract/    # Older static school project, served as-is
```

To add or change a project, edit `src/data/projects.ts`. The page renders from that list.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173/portfolio/
```

## Deploy

```bash
npm run deploy
```

This builds the site and pushes `dist/` to the `gh-pages` branch, which GitHub Pages serves.
