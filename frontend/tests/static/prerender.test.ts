import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import {
  DIST_DIR,
  LOCALES,
  SITE_ORIGIN,
  canonicalUrlForRoute,
  htmlFilePathForRoute,
  localizePath,
  parseHtml,
} from "./helpers";
import type { Locale } from "./helpers";

const PUBLICATION_SLUGS = [
  "galapagos-downscaling",
  "gar-trend-analysis",
  "cer-v2-precipitation",
  "galapagos-cloud-frequency",
  "qaidam-water-balance",
] as const;

const STATIC_BASE_PATHS = [
  "/",
  "/cv",
  "/publications",
  "/projects",
  "/contact",
  "/consulting",
  "/impressum",
  "/privacy",
  "/terms",
] as const;

const ALL_BASE_PATHS: readonly string[] = [
  ...STATIC_BASE_PATHS,
  ...PUBLICATION_SLUGS.map((slug) => `/publications/${slug}`),
];

const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  de: "de_DE",
  es: "es_ES",
};

describe("prerendered static HTML output", () => {
  it("emits non-empty prerendered HTML for every active route across EN, DE, and ES", () => {
    for (const locale of LOCALES) {
      for (const basePath of ALL_BASE_PATHS) {
        const routePath = localizePath(basePath, locale);
        const filePath = htmlFilePathForRoute(routePath);

        expect(
          existsSync(filePath),
          `Expected prerendered file for ${routePath} at ${filePath}`,
        ).toBe(true);

        const html = readFileSync(filePath, "utf8");
        const doc = parseHtml(html);

        const appRoot = doc.querySelector("#app");
        expect(appRoot, `Expected #app on ${routePath}`).not.toBeNull();
        expect(
          appRoot?.innerHTML.trim().length ?? 0,
          `Expected non-empty #app content on ${routePath}`,
        ).toBeGreaterThan(100);

        const mainEl = doc.querySelector("main#main-content");
        expect(mainEl, `Expected <main id="main-content"> on ${routePath}`).not.toBeNull();
        expect(
          mainEl?.textContent?.trim().length ?? 0,
          `Expected non-empty main text on ${routePath}`,
        ).toBeGreaterThan(40);
      }
    }
  });

  it("renders Publication Summary detail content (not the list) on /publications/:slug routes", () => {
    for (const locale of LOCALES) {
      for (const slug of PUBLICATION_SLUGS) {
        const routePath = localizePath(`/publications/${slug}`, locale);
        const html = readFileSync(htmlFilePathForRoute(routePath), "utf8");
        const doc = parseHtml(html);

        const detailSection = doc.querySelector("#publication-detail");
        expect(
          detailSection,
          `Expected #publication-detail section on ${routePath}`,
        ).not.toBeNull();
      }
    }
  });

  it("emits localized internal navigation links on German and Spanish prerendered pages", () => {
    const deHome = parseHtml(readFileSync(htmlFilePathForRoute("/de"), "utf8"));
    expect(deHome.querySelector("a.identity-link")?.getAttribute("href")).toBe("/de");
    expect(deHome.querySelector('nav.nav-links a[href="/de/projects"]')).not.toBeNull();
    expect(deHome.querySelector('nav.footer-legal a[href="/de/privacy"]')).not.toBeNull();

    const esHome = parseHtml(readFileSync(htmlFilePathForRoute("/es"), "utf8"));
    expect(esHome.querySelector("a.identity-link")?.getAttribute("href")).toBe("/es");
    expect(esHome.querySelector('nav.nav-links a[href="/es/projects"]')).not.toBeNull();
    expect(esHome.querySelector('nav.footer-legal a[href="/es/privacy"]')).not.toBeNull();
  });

  it("renders the full localized footer tagline without vue-i18n pipe truncation across EN, DE, and ES", () => {
    const expectedTaglines: Record<Locale, string> = {
      en: "Climate Scientist · Regional Climate Modelling, Downscaling, and Scientific Data Systems",
      de: "Klimawissenschaftler · Regionale Klimamodellierung, Downscaling und wissenschaftliche Datensysteme",
      es: "Científico del clima · Modelización climática regional, downscaling y sistemas de datos científicos",
    };

    for (const locale of LOCALES) {
      const routePath = localizePath("/", locale);
      const doc = parseHtml(readFileSync(htmlFilePathForRoute(routePath), "utf8"));
      const tagline = doc.querySelector("footer .footer-tagline")?.textContent?.trim() ?? "";

      expect(tagline, `Expected full footer tagline on ${routePath}`).toBe(
        expectedTaglines[locale],
      );
    }
  });

  it("frames homepage <title> with Canonical Identity, atmospheric/climate expertise, and BTU Cottbus-Senftenberg across EN, DE, and ES", () => {
    const expectedHomeTitles: Record<Locale, string> = {
      en: "Dr. Benjamin Schmidt | Atmospheric & Climate Scientist, BTU Cottbus-Senftenberg",
      de: "Dr. Benjamin Schmidt | Atmosphären- & Klimawissenschaftler, BTU Cottbus-Senftenberg",
      es: "Dr. Benjamin Schmidt | Científico Atmosférico y del Clima, BTU Cottbus-Senftenberg",
    };

    for (const locale of LOCALES) {
      const homePath = localizePath("/", locale);
      const homeDoc = parseHtml(readFileSync(htmlFilePathForRoute(homePath), "utf8"));
      const homeTitle = homeDoc.querySelector("title")?.textContent?.trim() ?? "";

      expect(homeTitle).toBe(expectedHomeTitles[locale]);
      expect(homeTitle).toContain("Dr. Benjamin Schmidt");
      expect(homeTitle).toContain("BTU Cottbus-Senftenberg");

      // Subpage titles stay clean (<Page Title> | Dr. Benjamin Schmidt)
      const cvPath = localizePath("/cv", locale);
      const cvDoc = parseHtml(readFileSync(htmlFilePathForRoute(cvPath), "utf8"));
      const cvTitle = cvDoc.querySelector("title")?.textContent?.trim() ?? "";
      expect(cvTitle).toMatch(/\| Dr\. Benjamin Schmidt$/);
      expect(cvTitle).not.toContain("BTU Cottbus-Senftenberg");
    }
  });

  it("emits localized lang, title, description, canonical, hreflang, Open Graph, and Twitter tags on every route", () => {
    const titlesByBasePath = new Map<string, Set<string>>();
    const descriptionsByBasePath = new Map<string, Set<string>>();

    for (const locale of LOCALES) {
      const seenDescriptionsInLocale = new Set<string>();

      for (const basePath of ALL_BASE_PATHS) {
        const routePath = localizePath(basePath, locale);
        const expectedCanonical = canonicalUrlForRoute(routePath);
        const html = readFileSync(htmlFilePathForRoute(routePath), "utf8");
        const doc = parseHtml(html);

        // <html lang="...">
        expect(doc.documentElement.getAttribute("lang")).toBe(locale);

        // Exactly one <title> containing canonical identity
        const titleEls = doc.querySelectorAll("title");
        expect(titleEls.length, `Expected single <title> on ${routePath}`).toBe(1);
        const title = titleEls[0]?.textContent?.trim() ?? "";
        expect(title.length, `Expected non-empty <title> on ${routePath}`).toBeGreaterThan(10);
        expect(title).toContain("Dr. Benjamin Schmidt");

        // Route-specific <meta name="description">
        const descEls = doc.querySelectorAll('meta[name="description"]');
        expect(descEls.length, `Expected single meta description on ${routePath}`).toBe(1);
        const description = descEls[0]?.getAttribute("content")?.trim() ?? "";
        expect(
          description.length,
          `Expected non-empty description on ${routePath}`,
        ).toBeGreaterThan(25);
        seenDescriptionsInLocale.add(description);

        // Track cross-locale variation
        if (!titlesByBasePath.has(basePath)) {
          titlesByBasePath.set(basePath, new Set());
        }
        titlesByBasePath.get(basePath)?.add(title);

        if (!descriptionsByBasePath.has(basePath)) {
          descriptionsByBasePath.set(basePath, new Set());
        }
        descriptionsByBasePath.get(basePath)?.add(description);

        // Self-referencing canonical URL anchored to production origin
        const canonicalEls = doc.querySelectorAll('link[rel="canonical"]');
        expect(canonicalEls.length, `Expected single canonical on ${routePath}`).toBe(1);
        expect(canonicalEls[0]?.getAttribute("href")).toBe(expectedCanonical);

        // Mutual hreflang links (en, de, es, x-default)
        const alternateEls = Array.from(doc.querySelectorAll('link[rel="alternate"][hreflang]'));
        const alternateMap = new Map(
          alternateEls.map((el) => [el.getAttribute("hreflang"), el.getAttribute("href")]),
        );

        expect(alternateMap.size, `Expected 4 hreflang alternates on ${routePath}`).toBe(4);
        expect(alternateMap.get("en")).toBe(canonicalUrlForRoute(localizePath(basePath, "en")));
        expect(alternateMap.get("de")).toBe(canonicalUrlForRoute(localizePath(basePath, "de")));
        expect(alternateMap.get("es")).toBe(canonicalUrlForRoute(localizePath(basePath, "es")));
        expect(alternateMap.get("x-default")).toBe(
          canonicalUrlForRoute(localizePath(basePath, "en")),
        );

        // Open Graph tags
        const expectedOgType = basePath.startsWith("/publications/") ? "article" : "website";
        expect(doc.querySelector('meta[property="og:type"]')?.getAttribute("content")).toBe(
          expectedOgType,
        );
        expect(doc.querySelector('meta[property="og:title"]')?.getAttribute("content")).toBe(title);
        expect(doc.querySelector('meta[property="og:description"]')?.getAttribute("content")).toBe(
          description,
        );
        expect(doc.querySelector('meta[property="og:url"]')?.getAttribute("content")).toBe(
          expectedCanonical,
        );
        expect(doc.querySelector('meta[property="og:locale"]')?.getAttribute("content")).toBe(
          OG_LOCALE[locale],
        );
        expect(doc.querySelector('meta[property="og:site_name"]')?.getAttribute("content")).toBe(
          "Dr. Benjamin Schmidt",
        );
        expect(doc.querySelector('meta[property="og:image"]')?.getAttribute("content")).toBe(
          `${SITE_ORIGIN}/og-image.png`,
        );

        const ogAlternateLocales = Array.from(
          doc.querySelectorAll('meta[property="og:locale:alternate"]'),
        )
          .map((el) => el.getAttribute("content"))
          .sort();
        const expectedOgAlternates = LOCALES.filter((l) => l !== locale)
          .map((l) => OG_LOCALE[l])
          .sort();
        expect(ogAlternateLocales).toEqual(expectedOgAlternates);

        // Twitter Card tags
        expect(doc.querySelector('meta[name="twitter:card"]')?.getAttribute("content")).toBe(
          "summary_large_image",
        );
        expect(doc.querySelector('meta[name="twitter:title"]')?.getAttribute("content")).toBe(
          title,
        );
        expect(doc.querySelector('meta[name="twitter:description"]')?.getAttribute("content")).toBe(
          description,
        );
        expect(doc.querySelector('meta[name="twitter:image"]')?.getAttribute("content")).toBe(
          `${SITE_ORIGIN}/og-image.png`,
        );
      }

      // Every route in a locale should have its own distinct description
      expect(seenDescriptionsInLocale.size).toBe(ALL_BASE_PATHS.length);
    }

    // Spot-check that titles and descriptions actually localize across EN/DE/ES
    expect(titlesByBasePath.get("/")?.size).toBe(3);
    expect(titlesByBasePath.get("/projects")?.size).toBe(3);
    expect(descriptionsByBasePath.get("/")?.size).toBe(3);
    expect(descriptionsByBasePath.get("/projects")?.size).toBe(3);
    expect(descriptionsByBasePath.get("/publications/galapagos-downscaling")?.size).toBe(3);
  });

  it("injects hero image preload only on homepages and preloads each route's active locale chunk", () => {
    for (const locale of LOCALES) {
      const homeDoc = parseHtml(
        readFileSync(htmlFilePathForRoute(localizePath("/", locale)), "utf8"),
      );
      expect(homeDoc.querySelector('link[rel="preload"][as="image"]')).not.toBeNull();
      expect(
        homeDoc.querySelector(`link[rel="modulepreload"][href^="/assets/${locale}-"]`),
      ).not.toBeNull();

      const projectsDoc = parseHtml(
        readFileSync(htmlFilePathForRoute(localizePath("/projects", locale)), "utf8"),
      );
      expect(projectsDoc.querySelector('link[rel="preload"][as="image"]')).toBeNull();
      expect(
        projectsDoc.querySelector(`link[rel="modulepreload"][href^="/assets/${locale}-"]`),
      ).not.toBeNull();
    }
  });

  it("generates a localized sitemap.xml with all active EN, DE, and ES URLs and xhtml:link alternates", () => {
    const sitemapPath = resolve(DIST_DIR, "sitemap.xml");
    expect(existsSync(sitemapPath)).toBe(true);

    const xml = readFileSync(sitemapPath, "utf8");
    expect(xml).toContain('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"');
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');

    const urlBlocks = Array.from(xml.matchAll(/<url>([\s\S]*?)<\/url>/g)).map((match) => match[1]);
    const expectedUrls = LOCALES.flatMap((locale) =>
      ALL_BASE_PATHS.map((basePath) => ({
        locale,
        basePath,
        loc: canonicalUrlForRoute(localizePath(basePath, locale)),
      })),
    );

    expect(urlBlocks.length).toBe(expectedUrls.length);

    const blockByLoc = new Map<string, string>();
    for (const block of urlBlocks) {
      const locMatch = block?.match(/<loc>([^<]+)<\/loc>/);
      expect(locMatch?.[1]).toBeTruthy();
      if (locMatch?.[1] && block) {
        blockByLoc.set(locMatch[1], block);
      }
    }

    for (const entry of expectedUrls) {
      const block = blockByLoc.get(entry.loc);
      expect(block, `Missing <url> entry in sitemap.xml for ${entry.loc}`).toBeTruthy();

      for (const altLocale of LOCALES) {
        const expectedHref = canonicalUrlForRoute(localizePath(entry.basePath, altLocale));
        expect(block).toContain(
          `<xhtml:link rel="alternate" hreflang="${altLocale}" href="${expectedHref}" />`,
        );
      }

      const defaultHref = canonicalUrlForRoute(localizePath(entry.basePath, "en"));
      expect(block).toContain(
        `<xhtml:link rel="alternate" hreflang="x-default" href="${defaultHref}" />`,
      );
    }
  });
});
