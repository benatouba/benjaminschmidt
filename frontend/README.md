# Frontend (Vue 3 + TypeScript + Vite 8 SSG)

This folder contains the statically prerendered multilingual frontend for Dr. Benjamin Schmidt's personal scientific profile and consulting website (`benrlschmidt.de`).

## Stack

- Vue 3 (Composition API) & TypeScript (`~6.0.2`)
- Vite 8 (Rolldown-based) with build-time static prerendering (`vite build --ssr` + `vue/server-renderer` via `scripts/prerender.ts`, see [ADR 0001](../docs/adr/0001-static-prerendering-with-vue.md))
- Vue Router 5 (explicit localized route table) & `vue-i18n` (EN / DE / ES)
- Self-hosted editorial typography (`@fontsource/merriweather`, `@fontsource/source-sans-3`) and custom CSS custom-property light/dark theme tokens
- Vitest + `happy-dom` + `@vue/test-utils`
- `pnpm` (`packageManager: pnpm@10.32.1`), `oxlint`, `eslint`, and `oxfmt`

## Localized Routing & Static Prerendering (SSG)

Per [ADR 0002](../docs/adr/0002-localized-url-prefixes-for-seo.md), English is served at root (`/`) while German and Spanish are served under `/de/...` and `/es/...` with consistent route slugs and mutual `hreflang` links:

- `/` (plus `/de`, `/es`) — Landing page (5-section Research Track overview & Consulting Track callout)
- `/publications` and `/publications/:slug` — Publication Summaries list (with kind filters) and dedicated detail views with `ScholarlyArticle` JSON-LD
- `/projects` — Academic Research Projects (including DFG FOR 5938 GArua) and Research Computing / HPC
- `/cv` — Unified Curriculum Vitae with `@media print` Print / Save as PDF export
- `/consulting` — Dedicated Consulting Track (advisory offerings, Alganize showcase, applied clients)
- `/contact` — Consolidated Public Contact (`benjamin.schmidt@b-tu.de`) and verified external profiles
- `/impressum`, `/privacy`, `/terms` — Trilingual statutory legal notices (GDPR / TDDDG)

During `pnpm build`, Vite compiles the client bundle and SSR server bundle (`src/entry-server.ts`), then `scripts/prerender.ts` emits standalone HTML files for every active localized route along with per-route SEO head metadata, JSON-LD, resource preload hints, and a localized `dist/sitemap.xml`. Retired paths (`/career`, `/profiles`, `/services`) are 301-redirected in `public/_redirects`.

## Runtime & Package Management

- Runtime target in devenv / Netlify: Node.js 25 (`pkgs.nodejs_25`)
- Package manager: `pnpm@10.32.1` (the devenv shell provides a `pnpm` wrapper that automatically runs inside `./frontend`)

## Scripts

Run from the repository root (via the devenv `pnpm` wrapper) or inside `frontend/`:

- `pnpm dev` — start the Vite development server (`--host`)
- `pnpm build` — type-check (`vue-tsc -b`), build client + SSR bundles, prerender all localized routes, and generate `dist/sitemap.xml`
- `pnpm preview` — preview the prerendered `dist/` output
- `pnpm typecheck` — run `vue-tsc --noEmit -p tsconfig.app.json`
- `pnpm test` — run all Vitest suites (`tests/static` post-build verification + `tests/client` `happy-dom` interaction tests)
- `pnpm test:static` — run post-build static HTML/SEO/asset tests against `dist/`
- `pnpm test:ui` — run client-side interaction tests in `happy-dom`
- `pnpm lint` — run `oxlint` (`lint:oxlint`) and `eslint` (`lint:vue`) with zero warnings allowed
- `pnpm format` / `pnpm format:check` — format or check formatting with `oxfmt`

## Devenv Tasks

From the repository root:

- `devenv up` — run the frontend dev server process
- `devenv tasks run frontend:build` — run the full SSG production build
- `devenv tasks run frontend:test` — run the Vitest test suite
- `devenv tasks run frontend:lint` — run all linters
- `devenv tasks run frontend:format` — format frontend files

## Project Structure

- `src/app.ts`, `src/main.ts`, `src/entry-server.ts` — shared app factory, client hydration entry, and SSR prerender entry
- `src/router/` — explicit localized route table (`routes.ts`), locale path helpers (`localize.ts`), and router setup
- `src/seo/` — unified head/Open Graph/hreflang manager (`head.ts`), `ProfilePage`/`Person` & `ScholarlyArticle` JSON-LD, and sitemap builder
- `src/components/layout/` — `SiteHeader`, `SiteFooter`, `PageSectionShell`, `PageBackground`, `ScrollToTop`
- `src/components/sections/` — page content sections (`HeroSection`, `ResearchFocusSection`, `PublicationsSection`, `PublicationDetailSection`, `ProjectsSection`, `CvSection`, `ConsultingSection`, `ContactSection`, etc.)
- `src/components/ui/` — `AppIcon`, `BrandMark`
- `src/i18n/locales/` — English, German, and Spanish UI messages and structured site content
- `src/data/legal/` — trilingual Impressum, Privacy Policy, and Terms of Use documents
- `scripts/prerender.ts` — Node 25 build-time static prerenderer and sitemap emitter
- `tests/static/` — post-build Vitest verification of prerendered HTML, SEO metadata, structured data, redirects, and brand assets
- `tests/client/` — `happy-dom` Vitest tests for locale switching, light/dark theme toggle, publication filtering, mobile drawer, and CV printing
