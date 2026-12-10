import { fileURLToPath, URL } from "node:url";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import type { Plugin } from "vite";

const srcPath = fileURLToPath(new URL("./src", import.meta.url));

/**
 * Tunes universal resource hints in the client index.html template:
 * - removes `<link rel="modulepreload">` tags for non-critical chunks (icons)
 *   so they don't compete with the critical path (they still load on demand);
 * - preloads the fonts used above the fold across all routes.
 *
 * Route-specific locale chunk modulepreload and homepage hero image preload
 * are injected per route during build-time prerendering (`scripts/prerender.ts`).
 */
function tuneResourceHints(): Plugin {
  return {
    name: "tune-resource-hints",
    enforce: "post",
    transformIndexHtml(html, ctx) {
      html = html.replace(
        /<link\s+rel="modulepreload"[^>]*href="[^"]*\/icons-[^"]*\.js"[^>]*>\s*/g,
        "",
      );

      const assets = Object.keys(ctx.bundle ?? {});
      const find = (pattern: RegExp) => assets.find((name) => pattern.test(name));

      const hints: string[] = [];

      for (const fontPattern of [
        /^assets\/source-sans-3-latin-400-normal-[\w-]+\.woff2$/,
        /^assets\/source-sans-3-latin-600-normal-[\w-]+\.woff2$/,
        /^assets\/source-sans-3-latin-700-normal-[\w-]+\.woff2$/,
        /^assets\/merriweather-latin-700-normal-[\w-]+\.woff2$/,
      ]) {
        const font = find(fontPattern);
        if (font) {
          hints.push(
            `<link rel="preload" as="font" type="font/woff2" crossorigin href="/${font}" />`,
          );
        }
      }

      if (hints.length === 0) {
        return html;
      }

      return html.replace("</head>", `${hints.join("\n    ")}\n  </head>`);
    },
  };
}

export default defineConfig({
  define: {
    // Composition API only; tree-shake the Options API runtime.
    __VUE_OPTIONS_API__: "false",
    // createI18n({ legacy: false }) and useI18n() only; no v-t / <i18n-t>.
    __VUE_I18N_FULL_INSTALL__: "false",
    __VUE_I18N_LEGACY_API__: "false",
    __INTLIFY_PROD_DEVTOOLS__: "false",
  },
  plugins: [vue(), tuneResourceHints()],
  resolve: {
    alias: {
      "@": srcPath,
    },
  },
});
