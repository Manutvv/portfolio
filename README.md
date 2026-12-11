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
| **Hani Beauty & Hair** | Website and booking/review backend for a hair salon in Helsinki |
| **Jarvis** | An always-on voice assistant for my laptop: wake word, speech-to-text, AI agent, spoken replies |
| **Abstract** | A landing page in plain HTML and CSS (school project), [live here](https://manutvv.github.io/portfolio/projects/abstract/) |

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
