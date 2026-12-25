# Fablo

Monorepo for FABLO web properties (npm workspaces).

```
apps/
  web/              # fablofoods.com — React + TypeScript + Vite
packages/
  tsconfig/         # shared TypeScript configs (@fablo/tsconfig)
```

## Getting started

Requires Node 20+.

```sh
npm install         # installs every workspace
npm run dev         # start apps/web at http://localhost:5173
npm run build       # build all workspaces
npm run lint        # lint all workspaces
npm run typecheck   # type-check all workspaces
npm test            # run unit tests (Vitest) in all workspaces
```

## Editing site copy

All text, links and WhatsApp messages live in
[`apps/web/src/content/content.json`](apps/web/src/content/content.json), typed by
[`apps/web/src/types/content.ts`](apps/web/src/types/content.ts). Static files (images, video, `CNAME`) are in
`apps/web/public/`.

## Adding a new app

1. Create `apps/<name>/` with its own `package.json` (name it `@fablo/<name>`).
2. Extend the shared config: `"extends": "@fablo/tsconfig/react.json"` (or `base.json`).
3. Run `npm install` at the repo root. Shared code can go in `packages/<name>` and be added as a
   dependency with `"@fablo/<name>": "*"`.

## Deployment

`.github/workflows/deploy.yml` builds `apps/web` and publishes `apps/web/dist` to GitHub Pages on every
push to `main`, after `npm audit`, lint, tests and build pass (pull requests run the same checks without deploying).
Dependabot (`.github/dependabot.yml`) keeps npm packages and the pinned action SHAs up to date. In the repository settings, set **Pages → Source** to **GitHub Actions**.

## SEO

- `npm run build` pre-renders the page to static HTML (`apps/web/src/entry-server.tsx` + `apps/web/scripts/prerender.mjs`), so crawlers see the full content without running JavaScript; the browser then hydrates it.
- Title, description, canonical URL, Open Graph tags and schema.org JSON-LD (Organization, WebSite) are generated from `content.json` in `apps/web/vite.config.ts`.
- `apps/web/public/` holds `robots.txt`, `sitemap.xml` (its `lastmod` is stamped at build time), `site.webmanifest` and `404.html`.
