import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { mdiHelpCircleOutline } from "@mdi/js";
import { describe, expect, it } from "vitest";

import {
  DIST_DIR,
  LOCALES,
  SITE_ORIGIN,
  assertCleanHeadingHierarchy,
  collectFilesWithExtension,
  htmlFilePathForRoute,
  localizePath,
  parseHtml,
} from "./helpers";
import type { Locale } from "./helpers";

describe("editorial visual redesign, 5-section homepage, 6-link nav, and theme system", () => {
  it("renders a focused 5-section homepage across EN, DE, and ES with Hero, Research Focus + BTU/GArua spotlight, Selected Publications, Featured Projects, and compact Consulting + Contact strip", () => {
    for (const locale of LOCALES) {
      const homePath = localizePath("/", locale);
      const doc = parseHtml(
        readFileSync(htmlFilePathForRoute(homePath), "utf8"),
        `${SITE_ORIGIN}${homePath}`,
      );

      const mainEl = doc.querySelector("main#main-content");
      expect(mainEl, `Expected <main#main-content> on ${homePath}`).not.toBeNull();

      // Exactly 5 top-level sections on the homepage
      const topSections = Array.from(mainEl!.querySelectorAll("section"));
      expect(
        topSections.length,
        `Expected exactly 5 homepage sections on ${homePath}, found ${topSections.length}: ${topSections.map((s) => s.id).join(", ")}`,
      ).toBe(5);
      expect(topSections.map((section) => section.id)).toEqual([
        "about",
        "research-focus",
        "publication-highlights",
        "projects",
        "consulting-contact",
      ]);

      // (1) Hero: portrait, Canonical Identity, BTU role, links to CV, Publications, ORCID, Google Scholar, GitHub
      const hero = topSections[0]!;
      expect(hero.querySelector("h1")?.textContent?.trim()).toBe("Dr. Benjamin Schmidt");
      expect(hero.textContent).toContain("BTU Cottbus-Senftenberg");
      expect(hero.querySelector(`a[href="${localizePath("/cv", locale)}"]`)).not.toBeNull();
      expect(
        hero.querySelector(`a[href="${localizePath("/publications", locale)}"]`),
      ).not.toBeNull();
      expect(hero.querySelector('a[href="https://orcid.org/0000-0002-9669-3360"]')).not.toBeNull();
      expect(
        hero.querySelector('a[href="https://scholar.google.de/citations?hl=de&user=cRAeTxYAAAAJ"]'),
      ).not.toBeNull();
      expect(hero.querySelector('a[href^="https://github.com/benatouba"]')).not.toBeNull();

      // Hero image sizes matches preload imagesizes
      const preloadImg = doc.querySelector('link[rel="preload"][as="image"]');
      const heroImg = hero.querySelector("img.profile-photo");
      expect(heroImg, `Expected hero portrait image on ${homePath}`).not.toBeNull();
      expect(heroImg?.getAttribute("sizes")).toBe(preloadImg?.getAttribute("imagesizes"));

      // (2) Research Focus + BTU / GArua spotlight
      const focusSection = topSections[1]!;
      expect(focusSection.textContent).toContain("GArua");
      expect(focusSection.textContent).toContain("DFG FOR 5938");
      expect(
        focusSection.querySelector('a[href="https://www.b-tu.de/fg-meteorologie/"]'),
      ).not.toBeNull();
      expect(focusSection.querySelectorAll(".focus-pillar").length).toBe(3);

      // (3) Selected Publications (3-4 cards)
      const pubSection = topSections[2]!;
      const pubCards = pubSection.querySelectorAll(".highlight-card");
      expect(pubCards.length).toBeGreaterThanOrEqual(3);
      expect(pubCards.length).toBeLessThanOrEqual(4);
      expect(
        pubSection.querySelector(`a[href="${localizePath("/publications", locale)}"]`),
      ).not.toBeNull();

      // (4) Featured Research Projects (3-4 cards, starting with GArua)
      const projectsSection = topSections[3]!;
      const projectCards = projectsSection.querySelectorAll(".project-card");
      expect(projectCards.length).toBeGreaterThanOrEqual(3);
      expect(projectCards.length).toBeLessThanOrEqual(4);
      expect(projectCards[0]?.textContent).toContain("GArua");
      expect(
        projectsSection.querySelector(`a[href="${localizePath("/projects", locale)}"]`),
      ).not.toBeNull();

      // (5) Compact Consulting callout (linking to /consulting) + Contact strip (mailto Public Contact)
      const closingSection = topSections[4]!;
      expect(
        closingSection.querySelector(`a[href="${localizePath("/consulting", locale)}"]`),
      ).not.toBeNull();
      const mailtoLink = closingSection.querySelector('a[href="mailto:benjamin.schmidt@b-tu.de"]');
      expect(
        mailtoLink,
        `Expected Public Contact mailto in closing strip on ${homePath}`,
      ).not.toBeNull();
      expect(mailtoLink?.getAttribute("target")).toBeNull();
    }
  });

  it("displays exactly 6 header navigation links, compact EN/DE/ES controls, theme toggle, and localized ARIA labels across EN, DE, and ES", () => {
    const expectations: Record<
      Locale,
      {
        navLabels: string[];
        skipText: string;
        openMenu: string;
        footerNav: string;
        langGroup: string;
      }
    > = {
      en: {
        navLabels: ["Publications", "Projects", "CV", "Consulting", "Contact", "Garden"],
        skipText: "Skip to content",
        openMenu: "Open navigation menu",
        footerNav: "Footer navigation",
        langGroup: "Language selection",
      },
      de: {
        navLabels: ["Publikationen", "Projekte", "Lebenslauf", "Beratung", "Kontakt", "Garten"],
        skipText: "Zum Inhalt springen",
        openMenu: "Navigationsmenü öffnen",
        footerNav: "Fußzeilennavigation",
        langGroup: "Sprachauswahl",
      },
      es: {
        navLabels: ["Publicaciones", "Proyectos", "CV", "Consultoría", "Contacto", "Jardín"],
        skipText: "Ir al contenido",
        openMenu: "Abrir menú de navegación",
        footerNav: "Navegación del pie de página",
        langGroup: "Selección de idioma",
      },
    };

    for (const locale of LOCALES) {
      const expected = expectations[locale];
      const homePath = localizePath("/", locale);
      const doc = parseHtml(readFileSync(htmlFilePathForRoute(homePath), "utf8"));

      // Brand links to localized home
      expect(doc.querySelector("a.identity-link")?.getAttribute("href")).toBe(homePath);

      // Exactly 6 navigation items
      const navLinks = Array.from(doc.querySelectorAll("nav.nav-links a.nav-link"));
      expect(navLinks.map((a) => a.textContent?.trim())).toEqual(expected.navLabels);

      // Garden is external with noopener noreferrer
      const gardenLink = navLinks.at(-1);
      expect(gardenLink?.getAttribute("href")).toBe("https://garden.benrlschmidt.de");
      expect(gardenLink?.getAttribute("target")).toBe("_blank");
      const relTokens = (gardenLink?.getAttribute("rel") ?? "").split(/\s+/);
      expect(relTokens).toContain("noopener");
      expect(relTokens).toContain("noreferrer");

      // Compact locale switcher with aria-pressed, lang, and accessible group label
      const langGroup = doc.querySelector(".lang-switcher");
      expect(langGroup?.getAttribute("aria-label")).toBe(expected.langGroup);
      const langButtons = Array.from(doc.querySelectorAll(".lang-switcher button.lang-btn"));
      expect(langButtons.map((btn) => btn.textContent?.trim())).toEqual(["EN", "DE", "ES"]);
      for (const btn of langButtons) {
        const code = btn.getAttribute("lang");
        expect(code).toMatch(/^(en|de|es)$/);
        expect(btn.getAttribute("aria-pressed")).toBe(code === locale ? "true" : "false");
        expect(btn.getAttribute("aria-label")?.trim().length ?? 0).toBeGreaterThan(3);
      }

      // Theme toggle present in header
      const themeBtn = doc.querySelector("button.theme-toggle");
      expect(themeBtn, `Expected theme toggle button on ${homePath}`).not.toBeNull();
      expect(themeBtn?.getAttribute("aria-pressed")).toMatch(/^(true|false)$/);
      expect(themeBtn?.getAttribute("aria-label")?.trim().length ?? 0).toBeGreaterThan(5);

      // Localized ARIA labels (no hardcoded English on DE/ES)
      expect(doc.querySelector("a.skip-link")?.textContent?.trim()).toBe(expected.skipText);
      expect(doc.querySelector("button.menu-toggle")?.getAttribute("aria-label")).toBe(
        expected.openMenu,
      );
      expect(doc.querySelector("nav.footer-nav")?.getAttribute("aria-label")).toBe(
        expected.footerNav,
      );
    }
  });

  it("renders zero '?' fallback icons and maintains a single H1 and unbroken heading hierarchy across every prerendered HTML page", () => {
    const htmlFiles = collectFilesWithExtension(DIST_DIR, ".html");
    expect(htmlFiles.length).toBe(42);

    for (const filePath of htmlFiles) {
      const html = readFileSync(filePath, "utf8");
      const doc = parseHtml(html);

      const fallbackPaths = Array.from(doc.querySelectorAll("svg path")).filter(
        (pathEl) => pathEl.getAttribute("d") === mdiHelpCircleOutline,
      );
      expect(
        fallbackPaths.length,
        `Found ${fallbackPaths.length} fallback '?' icon(s) in ${filePath}`,
      ).toBe(0);

      assertCleanHeadingHierarchy(doc, filePath);
    }
  });

  it("ships a pre-paint theme initialization script, dark-mode tokens, restrained container width, light print overrides, and zero font-weight 650 or reveal-up opacity-0 stalls", () => {
    const indexHtml = readFileSync(resolve(DIST_DIR, "index.html"), "utf8");
    const doc = parseHtml(indexHtml);

    const headScripts = Array.from(doc.head.querySelectorAll("script:not([type])"));
    const themeInitScript = headScripts.find((script) =>
      script.textContent?.includes('localStorage.getItem("theme")'),
    );
    expect(
      themeInitScript,
      "Expected inline pre-paint theme initialization script in <head>",
    ).toBeDefined();
    expect(themeInitScript?.textContent).toContain("prefers-color-scheme: dark");
    expect(themeInitScript?.textContent).toContain("data-theme");

    const cssFiles = collectFilesWithExtension(resolve(DIST_DIR, "assets"), ".css");
    const combinedCss = cssFiles.map((filePath) => readFileSync(filePath, "utf8")).join("\n");

    // Dark-mode color tokens and print light-color override
    expect(combinedCss).toMatch(/\[data-theme=["']?dark["']?\]/);
    expect(combinedCss).toMatch(/@media print[\s\S]*\[data-theme=["']?dark["']?\]/);

    // Restrained ~1040-1120px editorial container width (no 1440px stretch)
    expect(combinedCss).toMatch(/1080px|1100px|1040px|1120px/);
    expect(combinedCss).not.toContain("1440px");

    // Zero unsupported font-weight: 650
    expect(combinedCss).not.toMatch(/font-weight:\s*650/);

    // Zero off-screen on-mount reveal-up opacity:0 animations
    expect(combinedCss).not.toMatch(/\.reveal-up\b/);
  });

  it("discloses the strictly necessary localStorage 'theme' key in EN, DE, and ES GDPR/TDDDG Privacy Policies", () => {
    const patterns: Record<Locale, RegExp> = {
      en: /localStorage \(key "theme"\)/,
      de: /localStorage \(Schlüssel „theme“\)/,
      es: /localStorage \(clave «theme»\)/,
    };

    for (const locale of LOCALES) {
      const privacyPath = localizePath("/privacy", locale);
      const doc = parseHtml(readFileSync(htmlFilePathForRoute(privacyPath), "utf8"));
      const storageSection = doc.querySelector("#storage-fonts");
      expect(storageSection, `Expected #storage-fonts section on ${privacyPath}`).not.toBeNull();

      const text = storageSection?.textContent ?? "";
      expect(text).toContain("TDDDG");
      expect(text).toMatch(patterns[locale]);
      expect(text).toContain("locale");
      expect(text).toContain("route-chunk-reload");
    }
  });
});
