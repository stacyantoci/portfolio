# Portfolio — notes for Claude

Personal portfolio of Stacy (Стася) Antoci, product designer. Live: https://stacyantoci.github.io/portfolio/

## Working with the owner
- She is a designer, not a developer: Claude owns all technical work end to end (code, branches, PRs, merges, deploy checks). She sends content and design decisions.
- Talk to her in Ukrainian, briefly, explaining tech with design analogies (Figma components, variables).
- She writes texts in Ukrainian first. Keep **both** `uk.md` and `en.md` in sync on every content change; the English version is a translation.

## Workflow
- `main` is protected (ruleset): no direct pushes. Every change: short branch (`feat/`, `fix/`, `content/`, `design/`) → PR via REST API (`gh api repos/stacyantoci/portfolio/pulls`) → squash merge (`.../pulls/N/merge`, `merge_method=squash`). GraphQL (`gh pr create`) is not available.
- Every push to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`. After merging, confirm the change is live with curl.
- Repository settings cannot be changed from Claude sessions; ask her to click them.
- Before pushing, run `npm run build`; check pages with Playwright at desktop and phone widths (no horizontal scroll).

## Content rules
- Never invent metrics or results. Mark missing data as `[TODO: …]` in the case text.
- Case studies: `src/content/cases/<slug>/{en,uk}.md`, schema in `src/content.config.ts`, guide in `docs/how-to-add-a-case.md`.
  - `draft: true` hides a case from the home page; it stays reachable by direct link and is listed on `/drafts/`.
  - Chapters: `## Short label` (Задача / Дослідження / Гіпотези / Рішення / Результат) followed by `### Headline-conclusion` in plain product language.
- No detective / "investigation" theme (dropped 2026-12-05): plain product-design wording everywhere — cases, not case files; no eyebrows above section titles.
- NDA: the Identify App cases use an anonymised product name; do not mention the real company. Testimonials use first names and roles only unless she says otherwise.
- The repository is public: anything committed is visible to everyone, drafts included.
- Interface strings (both languages) and contacts: `src/i18n/ui.ts`. Testimonials: `src/data/testimonials.ts`. Home pockets, badge and "About" photos: `src/data/home.ts`.

## Design
- Visual style is a placeholder until she provides palette and fonts from Figma. Tokens live in `src/styles/tokens.css`; components use semantic tokens only.
- Fonts must support Cyrillic.
