# Corporate eval on open-slide

- Presentation: `slides/corporate-eval/index.tsx`, 19 pages on a 1920×1080 canvas.
- Read `.agents/skills/slide-authoring/SKILL.md` before editing pages.
- Preserve the Russian text, page order, and index-aligned `notes` export unless the user asks to change them.
- Scope styles to `.eval-page`; use the exported design tokens for palette and fonts.
- Verify with `npm run typecheck` and `BASE_PATH=/2026-tl-eval/ npm run build`.
- GitHub Pages deploys through `.github/workflows/deploy.yml` on pushes to `main`.
- Regenerate engine-managed skills with `npm run sync:skills` after engine updates.
