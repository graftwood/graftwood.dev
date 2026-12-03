# Repository Guidelines

The marketing site for [Graftwood](https://github.com/graftwood/graftwood),
served at https://graftwood.dev. It is a static [Astro](https://astro.build)
site with Tailwind CSS, deployed to GitHub Pages. There is no server code and
no runtime data fetching; keep it that way.

- Write the project name as **Graftwood** in prose and `graftwood` in
  identifiers, paths, and URLs.
- Keep claims in sync with the main repository's README and `docs/`. Do not
  state a capability or a benchmark number the engine does not have.
- Brand assets and colors come from the main repository
  (`docs/images/brand/`, `apps/web/src/app/globals.css`). Colors are theme
  variables in `src/styles/global.css`.
- Build output is `dist/`; `public/CNAME` (the custom domain) and
  `public/.nojekyll` must stay in `public/` so they ship with it.
- Before opening a pull request run `pnpm check` and `pnpm build` and report
  the results. Never commit directly to `main`; branch first, one branch per
  logical change, and open pull requests ready for review.
- Commit subjects are concise and imperative. Never commit secrets.
