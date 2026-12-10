import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import type { Plugin } from "vite";
import VueRouter from "vue-router/vite";
import vue from "@vitejs/plugin-vue";

const srcPath = fileURLToPath(new URL("./src", import.meta.url));

/**
 * Tunes resource hints in the generated index.html:
 * - removes `<link rel="modulepreload">` tags for non-critical chunks (icons)
 *   so they don't compete with the critical path (they still load on demand);
 * - preloads the default-locale (en) chunk, since bootstrap awaits it before
 *   mounting and it would otherwise be a sequential round trip;
 * - preloads the hero profile image and the fonts used above the fold, which
 *   are otherwise only discovered after CSS/JS execute.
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

      const enChunk = find(/^assets\/en-[\w-]+\.js$/);
      if (enChunk) {
        hints.push(`<link rel="modulepreload" crossorigin href="/${enChunk}">`);
      }

      for (const fontPattern of [
        /^assets\/source-sans-3-latin-400-normal-[\w-]+\.woff2$/,
        /^assets\/source-sans-3-latin-600-normal-[\w-]+\.woff2$/,
        /^assets\/merriweather-latin-700-normal-[\w-]+\.woff2$/,
      ]) {
        const font = find(fontPattern);
        if (font) {
          hints.push(
            `<link rel="preload" as="font" type="font/woff2" crossorigin href="/${font}">`,
          );
        }
      }

      const heroSmall = find(/^assets\/cv-profile-pro-256-[\w-]+\.webp$/);
      const heroLarge = find(/^assets\/cv-profile-pro-384-[\w-]+\.webp$/);
      if (heroSmall && heroLarge) {
        hints.push(
          `<link rel="preload" as="image" fetchpriority="high" imagesrcset="/${heroSmall} 256w, /${heroLarge} 384w" imagesizes="(max-width: 980px) 180px, 240px">`,
        );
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
  plugins: [
    VueRouter({
      dts: "src/route-map.d.ts",
      routesFolder: "src/pages",
    }),
    vue(),
    tuneResourceHints(),
  ],
  resolve: {
    alias: {
      "@": srcPath,
    },
  },
});
