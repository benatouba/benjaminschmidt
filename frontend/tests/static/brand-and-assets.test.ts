import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { Window } from "happy-dom";
import { describe, expect, it } from "vitest";

const FRONTEND_DIR = resolve(import.meta.dirname, "../..");
const REPO_ROOT = resolve(FRONTEND_DIR, "..");
const DIST_DIR = resolve(FRONTEND_DIR, "dist");
const SITE_ORIGIN = "https://benrlschmidt.de";

const LOCALES = ["en", "de", "es"] as const;
type Locale = (typeof LOCALES)[number];

const localizePath = (basePath: string, locale: Locale): string => {
  if (locale === "en") {
    return basePath;
  }

  return basePath === "/" ? `/${locale}` : `/${locale}${basePath}`;
};

const htmlFilePathForRoute = (routePath: string): string => {
  if (routePath === "/") {
    return resolve(DIST_DIR, "index.html");
  }

  return resolve(DIST_DIR, routePath.replace(/^\/+/, ""), "index.html");
};

const parseHtml = (html: string) => {
  const window = new Window({ url: SITE_ORIGIN });
  window.document.write(html);
  return window.document;
};

const readPngDimensions = (filePath: string): { width: number; height: number } => {
  const buf = readFileSync(filePath);
  const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  for (let i = 0; i < pngSignature.length; i += 1) {
    expect(buf[i], `Expected valid PNG signature in ${filePath}`).toBe(pngSignature[i]);
  }
  expect(buf.subarray(12, 16).toString("ascii")).toBe("IHDR");
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
  };
};

describe("atmospheric BS monogram logo, brand assets, preload hints, and repository hygiene", () => {
  it("ships the redesigned ocean-teal and warm-ochre atmospheric BS monogram SVG favicon and inline theme-adaptive header BrandMark", () => {
    const faviconSvgPath = resolve(DIST_DIR, "favicon.svg");
    expect(existsSync(faviconSvgPath), "Expected dist/favicon.svg").toBe(true);

    const svg = readFileSync(faviconSvgPath, "utf8");
    expect(svg).toContain("<svg");
    expect(svg.toLowerCase()).toContain("#0d5c7f");
    expect(svg.toLowerCase()).toContain("#8a5a10");
    expect(svg.toLowerCase()).not.toContain("#0f172a");
    expect(svg.toLowerCase()).not.toContain("#22d3ee");
    expect(svg.toLowerCase()).not.toContain("#67e8f9");
    // Curved atmospheric contour / isobar geometry (Bezier curves), not a rectilinear grid
    expect(svg).toMatch(/\bd="[^"]*[CcQqSs]/);

    // Header renders inline SVG brand mark (adapting via CSS custom properties) instead of static <img>
    for (const locale of LOCALES) {
      const homePath = localizePath("/", locale);
      const doc = parseHtml(readFileSync(htmlFilePathForRoute(homePath), "utf8"));
      const identityLink = doc.querySelector("header a.identity-link");
      expect(identityLink, `Expected identity link in header on ${homePath}`).not.toBeNull();

      const inlineSvg = identityLink?.querySelector("svg.brand-mark");
      expect(
        inlineSvg,
        `Expected inline <svg class="brand-mark"> inside header identity link on ${homePath}`,
      ).not.toBeNull();
      expect(inlineSvg?.getAttribute("aria-hidden")).toBe("true");
      expect(identityLink?.querySelector("img.brand-mark")).toBeNull();

      const svgMarkup = inlineSvg?.outerHTML.toLowerCase() ?? "";
      expect(svgMarkup).not.toContain("#0f172a");
      expect(svgMarkup).not.toContain("#22d3ee");
    }
  });

  it("ships matching rasterized favicons, multi-size favicon.ico, refreshed 1200x630 og-image.png, updated site.webmanifest, and synchronized cache-busting versions", () => {
    const expectedPngs: Array<{ file: string; width: number; height: number }> = [
      { file: "favicon-16x16.png", width: 16, height: 16 },
      { file: "favicon-32x32.png", width: 32, height: 32 },
      { file: "apple-touch-icon.png", width: 180, height: 180 },
      { file: "android-chrome-192x192.png", width: 192, height: 192 },
      { file: "android-chrome-512x512.png", width: 512, height: 512 },
      { file: "og-image.png", width: 1200, height: 630 },
    ];

    for (const { file, width, height } of expectedPngs) {
      const filePath = resolve(DIST_DIR, file);
      expect(existsSync(filePath), `Expected dist/${file}`).toBe(true);
      expect(readPngDimensions(filePath), `Expected ${file} to be ${width}x${height}`).toEqual({
        width,
        height,
      });
    }

    // Multi-size favicon.ico (ICONDIR header: reserved=0, type=1, count>=2)
    const icoPath = resolve(DIST_DIR, "favicon.ico");
    expect(existsSync(icoPath), "Expected dist/favicon.ico").toBe(true);
    const icoBuf = readFileSync(icoPath);
    expect(icoBuf.readUInt16LE(0)).toBe(0);
    expect(icoBuf.readUInt16LE(2)).toBe(1);
    expect(icoBuf.readUInt16LE(4)).toBeGreaterThanOrEqual(2);

    // Updated site.webmanifest palette & Climate Scientist identity
    const manifestPath = resolve(DIST_DIR, "site.webmanifest");
    expect(existsSync(manifestPath), "Expected dist/site.webmanifest").toBe(true);
    const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as {
      name: string;
      short_name: string;
      description: string;
      theme_color: string;
      background_color: string;
      icons: Array<{ src: string; sizes: string; type: string }>;
    };

    expect(manifest.name).toBe("Dr. Benjamin Schmidt");
    expect(manifest.description).toMatch(/Climate Scientist/i);
    expect(manifest.theme_color.toLowerCase()).toBe("#0d5c7f");
    expect(manifest.background_color.toLowerCase()).toBe("#f5f7fa");

    // Cache-busting query string bumped from old 20260406-3 and consistent across index.html & site.webmanifest
    const indexHtml = readFileSync(resolve(DIST_DIR, "index.html"), "utf8");
    const doc = parseHtml(indexHtml);
    const versionedHrefs = [
      doc.querySelector('link[rel="icon"][type="image/svg+xml"]')?.getAttribute("href"),
      doc.querySelector('link[rel="icon"][sizes="32x32"]')?.getAttribute("href"),
      doc.querySelector('link[rel="icon"][sizes="16x16"]')?.getAttribute("href"),
      doc.querySelector('link[rel="shortcut icon"]')?.getAttribute("href"),
      doc.querySelector('link[rel="apple-touch-icon"]')?.getAttribute("href"),
      doc.querySelector('link[rel="manifest"]')?.getAttribute("href"),
      ...manifest.icons.map((icon) => icon.src),
    ];

    const versionTokens = new Set<string>();
    for (const href of versionedHrefs) {
      expect(href, "Expected non-empty versioned brand asset URL").toBeTruthy();
      const match = href?.match(/\?v=([0-9-]+)$/);
      expect(match?.[1], `Expected ?v=... cache-buster on ${href}`).toBeTruthy();
      expect(match?.[1]).not.toBe("20260406-3");
      if (match?.[1]) {
        versionTokens.add(match[1]);
      }
    }
    expect(
      versionTokens.size,
      `Expected one consistent favicon/manifest cache-buster version, got: ${Array.from(versionTokens).join(", ")}`,
    ).toBe(1);

    // Obsolete dark-navy concept favicons directory removed
    expect(existsSync(resolve(DIST_DIR, "favicons"))).toBe(false);
  });

  it("aligns font preload hints (including source-sans-3 700) and responsive hero portrait imagesizes with rendered CSS sizes", () => {
    const expectedHeroSizes = "(max-width: 560px) 136px, (max-width: 860px) 152px, 210px";

    for (const locale of LOCALES) {
      const homePath = localizePath("/", locale);
      const doc = parseHtml(readFileSync(htmlFilePathForRoute(homePath), "utf8"));

      const fontPreloads = Array.from(
        doc.querySelectorAll('link[rel="preload"][as="font"][type="font/woff2"]'),
      ).map((el) => el.getAttribute("href") ?? "");

      expect(
        fontPreloads.some((href) =>
          /\/assets\/source-sans-3-latin-400-normal-[\w-]+\.woff2$/.test(href),
        ),
        `Expected source-sans-3 400 font preload on ${homePath}`,
      ).toBe(true);
      expect(
        fontPreloads.some((href) =>
          /\/assets\/source-sans-3-latin-600-normal-[\w-]+\.woff2$/.test(href),
        ),
        `Expected source-sans-3 600 font preload on ${homePath}`,
      ).toBe(true);
      expect(
        fontPreloads.some((href) =>
          /\/assets\/source-sans-3-latin-700-normal-[\w-]+\.woff2$/.test(href),
        ),
        `Expected source-sans-3 700 font preload on ${homePath}`,
      ).toBe(true);
      expect(
        fontPreloads.some((href) =>
          /\/assets\/merriweather-latin-700-normal-[\w-]+\.woff2$/.test(href),
        ),
        `Expected merriweather 700 font preload on ${homePath}`,
      ).toBe(true);

      const heroPreload = doc.querySelector('link[rel="preload"][as="image"]');
      const heroImg = doc.querySelector("img.profile-photo");
      expect(heroPreload?.getAttribute("imagesizes")).toBe(expectedHeroSizes);
      expect(heroImg?.getAttribute("sizes")).toBe(expectedHeroSizes);
    }
  });

  it("removes unused template assets and stale Quartz submodule, updates README, declares packageManager, and wires frontend:test task", () => {
    // Unused Vite icon sprite removed from dist/ and _headers
    expect(existsSync(resolve(DIST_DIR, "icons.svg"))).toBe(false);
    const headersPath = resolve(DIST_DIR, "_headers");
    expect(existsSync(headersPath), "Expected dist/_headers").toBe(true);
    const headers = readFileSync(headersPath, "utf8");
    expect(headers).not.toContain("/icons.svg");
    expect(headers).toContain("/favicon.svg");
    expect(headers).toContain("/og-image.png");

    // Unused template assets in src/assets removed while portrait assets stay intact
    expect(existsSync(resolve(FRONTEND_DIR, "src/assets/vite.svg"))).toBe(false);
    expect(existsSync(resolve(FRONTEND_DIR, "src/assets/vue.svg"))).toBe(false);
    expect(existsSync(resolve(FRONTEND_DIR, "src/assets/hero.png"))).toBe(false);
    expect(existsSync(resolve(FRONTEND_DIR, "src/assets/cv-profile-pro-256.webp"))).toBe(true);
    expect(existsSync(resolve(FRONTEND_DIR, "src/assets/cv-profile-pro-384.webp"))).toBe(true);

    // Stale garden/_quartz-upstream submodule removed while external garden link stays intact
    expect(existsSync(resolve(REPO_ROOT, ".gitmodules"))).toBe(false);
    expect(existsSync(resolve(REPO_ROOT, "garden/_quartz-upstream"))).toBe(false);
    const homeDoc = parseHtml(readFileSync(htmlFilePathForRoute("/"), "utf8"));
    expect(homeDoc.querySelector('header a[href="https://garden.benrlschmidt.de"]')).not.toBeNull();

    // packageManager declared cleanly in frontend/package.json
    const pkg = JSON.parse(readFileSync(resolve(FRONTEND_DIR, "package.json"), "utf8")) as {
      packageManager?: string;
    };
    expect(pkg.packageManager).toBe("pnpm@10.32.1");

    // flake.nix defines frontend:test task
    const flake = readFileSync(resolve(REPO_ROOT, "flake.nix"), "utf8");
    expect(flake).toContain('"frontend:test"');

    // frontend/README.md reflects Vue 3 + Vite 8 SSG + localized routing + Vitest without Vuetify
    const readme = readFileSync(resolve(FRONTEND_DIR, "README.md"), "utf8");
    expect(readme).not.toMatch(/Vuetify/i);
    expect(readme).not.toContain("vue-router/vite");
    expect(readme).toMatch(/SSG|prerender/i);
    expect(readme).toContain("/de");
    expect(readme).toContain("/es");
    expect(readme).toMatch(/Vitest/i);
  });
});
