# Build-time static prerendering on Vue 3

The site is a Vue 3 + Vite SPA deployed to Netlify, which previously served an empty HTML shell (`<div id="app">`) to search crawlers and social link scrapers. We will keep Vue 3, Vite, and Netlify and add build-time static prerendering (SSG) so every route ships full HTML with route-specific `<title>`, `<meta description>`, canonical URLs, Open Graph tags, and JSON-LD.

## Considered Options

- **Migrate to a static-first framework (e.g. Astro)**: gives zero-JS HTML by default, but requires rewriting the existing Vue 3 components, `vue-i18n` setup, and Nix/Netlify build pipeline for marginal SEO gain over prerendered HTML.
- **Keep pure client-side rendering (CSR)**: avoids build-pipeline changes, but leaves non-JS crawlers, academic link previews, and multilingual SEO degraded.
