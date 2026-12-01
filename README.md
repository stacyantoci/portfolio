# portfolio

Personal portfolio — design & code by Stacy Antoci.

🌐 **Live:** https://stacyantoci.github.io/portfolio/

Built with [Astro](https://astro.build).

## Run locally

Requires Node.js 22+.

```bash
npm install
npm run dev
```

Then open http://localhost:4321/portfolio/

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Local dev server with live reload    |
| `npm run build`   | Production build into `dist/`        |
| `npm run preview` | Preview the production build locally |

## Project structure

```
src/
  pages/        # every file here = a page on the site
  components/   # reusable UI pieces
  layouts/      # page templates
  styles/       # design tokens and global styles
public/         # static files copied as-is (favicon, images)
```

## Workflow

- `main` is always deployable; every push to it deploys the site to GitHub Pages.
- Work happens in short-lived branches, merged into `main` via pull request (squash merge):
  - `design/*` — UI kit, tokens, visual changes (e.g. `design/ui-kit`)
  - `feat/*` — new sections and pages (e.g. `feat/hero`)
  - `fix/*` — bug fixes (e.g. `fix/mobile-menu`)

## License

Code is [MIT](LICENSE). Images, texts and case studies © Stacy Antoci, all rights reserved.
