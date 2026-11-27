# promptdrake portfolio

Portfolio for Mas Ipan (`promptdrake`), a backend developer and the founder of
[Aisbir Cloud Nusantara](https://aisbirnusantara.com). Built with Astro, React,
Tailwind CSS, and [Cloudflare Kumo UI](https://kumo-ui.com/).

## Features

- GitHub-backed project gallery with repository banners, source, and demo
  links.
- Project roadmap covering Elite SMP, Sumshiiy, Aisbir Cloud, and Aisbir Cloud
  Nusantara.
- Dark and light mode with a persisted preference and no flash on load.
- Scroll-driven project stack: cards pin and overlap one by one as you scroll,
  with tighter offsets on mobile so the effect works on phones too.
- Full-viewport hero that keeps the next section below the first fold.
- Scroll-driven 3D hobby deck that rotates between the homelab and custom PC
  build while keeping the active card readable on desktop and mobile.
- Word-by-word scroll reveal with a post-reveal morph for the About and Academic
  background headings; it replays when the section re-enters view.
- Scroll-driven 2D entrance animations, a page progress bar, and an animated
  roadmap rail.
- Flat, solid-color design with no gradients.
- Responsive layout and reduced-motion support.

## Commands

| Command           | Action                                   |
| :---------------- | :--------------------------------------- |
| `npm install`     | Install dependencies                     |
| `npm run dev`     | Start the dev server at `localhost:4321` |
| `npm run build`   | Build the production site to `./dist/`   |
| `npm run preview` | Preview the production build             |
| `npm run check`   | Run Astro and TypeScript diagnostics     |

## Structure

```text
src/
  components/       React sections, scroll effects, and shared UI
  data/             Profile, projects, skills, and roadmap content
  layouts/          HTML shell and theme bootstrap
  pages/            Astro routes
  styles/           Tailwind, Kumo, and motion styles
public/
  assets/           GitHub avatar and roadmap logos
  assets/projects/  Project card banners from the GitHub repositories
```

## Content

- Profile, social links, projects, and the roadmap live in
  `src/data/portfolio.ts`.
- Project cards use repositories from `https://github.com/promptdrake`.
- Project card banners live in `public/assets/projects/`. They come from each
  repository's GitHub social preview, README artwork, or app screenshot. If a
  repository gains a better banner, replace the file in that folder.
- Roadmap entries link to the Elite SMP site and Aisbir Cloud Nusantara.
- `public/assets/sumshiiy.svg` is a vector recreation of the Sumshiiy mark. If
  you have the original image, save it as `public/assets/sumshiiy.png` and
  update the roadmap image path.
- Theme preference is stored under `promptdrake-theme` and applied through
  `data-mode` on the `<html>` element. Kumo semantic tokens handle both themes.

## Fonts

Typography is local through Fontsource, so the site does not depend on Google
Fonts at runtime:

- **Unbounded** for the hero, section headings, brand, and stats.
- **Space Grotesk** for body copy and interface text.
- **JetBrains Mono** for code, labels, dates, and small metadata.

Font tokens are defined in `src/styles/global.css`.

## Kumo notes

Kumo is a React component library, so interactive sections are React islands
(`client:load` or `client:visible`). Static sections render through Astro without
extra client JavaScript. Scroll effects are handled by
`src/components/ScrollEffects.astro` using IntersectionObserver and
requestAnimationFrame, so they respect `prefers-reduced-motion`.

Kumo styles are imported before Tailwind in `src/styles/global.css`, and Tailwind
scans Kumo's distribution files through the `@source` directive.
