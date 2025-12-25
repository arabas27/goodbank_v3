## Purpose

This file guides AI coding agents to be productive in this repository (React Router v7 template with SSR + Tailwind).

## Big picture

- App type: full-stack React Router v7 template with server-side rendering enabled by default ([react-router.config.ts](react-router.config.ts)).
- Routing: file-based routes live under `app/routes/`. Route modules commonly export `default`, `meta`, `links`, and error boundaries (see [app/routes/home.tsx](app/routes/home.tsx)).
- Entry / layout: `app/root.tsx` provides the HTML layout, `ErrorBoundary`, and the top-level `Outlet` used by nested routes.
- Build output: `react-router build` writes `build/client/` (static assets) and `build/server/` (server bundle). The app is served with `react-router-serve` in `npm start`.

## Key commands (from package.json)

- `npm run dev` — dev server (uses `react-router dev`, powered by Vite). See [package.json](package.json).
- `npm run build` — production build (`react-router build`).
- `npm start` — serves `./build/server/index.js` via `react-router-serve`.
- `npm run typecheck` — runs `react-router typegen` then `tsc` to generate route types (look for `+types/*` imports in route files).

## Project-specific conventions & patterns

- File-based routing: add new pages by creating files under `app/routes/` (e.g. `app/routes/settings.tsx`). Export `meta` and default component; types are generated under `+types` via `react-router typegen`.
- Types: route types are imported from generated files like `./+types/home` (see [app/routes/home.tsx](app/routes/home.tsx)). Run `npm run typecheck` after adding routes to update types.
- SSR-first: `react-router.config.ts` sets `ssr: true`. Treat code as SSR by default (use `import.meta.env.SSR` when necessary). To convert to SPA, change that config.
- Styling: Tailwind is configured via `@tailwindcss/vite` and the CSS entry is `app/app.css` (see `vite.config.ts`).
- Error handling: use `isRouteErrorResponse` from `react-router` in `ErrorBoundary` implementations (pattern present in `app/root.tsx`).

## Integration points & external deps

- React Router v7 dev/build/serve plugins and helpers (`@react-router/dev`, `@react-router/node`, `@react-router/serve`).
- Tailwind via `@tailwindcss/vite` and `tailwindcss` devDependency. Keep plugin list in [vite.config.ts](vite.config.ts).
- Docker: a `Dockerfile` is present; artifact expected from `npm run build` (see `README.md`).

## When modifying routes or adding pages

1. Add the route file under `app/routes/` and export `default` component and `meta` as needed.
2. Run `npm run typecheck` to generate `+types` and fix any type errors.
3. Test in dev with `npm run dev` (server HMR via `react-router dev`).

## Files to inspect for context

- [package.json](package.json) — scripts and deps
- [vite.config.ts](vite.config.ts) — Vite plugins (Tailwind, react-router, tsconfig paths)
- [react-router.config.ts](react-router.config.ts) — SSR and router options
- [app/root.tsx](app/root.tsx) — Layout, ErrorBoundary, top-level Outlet
- [app/routes/home.tsx](app/routes/home.tsx) — example route file
- [README.md](README.md) — usage and Docker notes

## Agent guidance / Do's and Don'ts

- Do respect SSR-first assumptions; use `import.meta.env.SSR` to branch runtime code.
- Do not replace `react-router` CLI scripts with direct `vite` commands — the project relies on `react-router dev/build/serve` for proper routing and typegen.
- When adding or renaming routes, update types via `npm run typecheck` before committing.
- Prefer small, focused changes; run `npm run dev` locally to verify HMR and route loading.

## Feedback

If any guidance is unclear or you want more examples (e.g., patterns for loaders/actions, testing strategy), tell me which area to expand.
