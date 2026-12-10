import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { mdiHelpCircleOutline } from "@mdi/js";
import { Window } from "happy-dom";
import { describe, expect, it } from "vitest";

const DIST_DIR = resolve(import.meta.dirname, "../../dist");
const SITE_ORIGIN = "https://benrlschmidt.de";

const collectFilesWithExtension = (dir: string, ext: string): string[] => {
  const results: string[] = [];

  for (const entry of readdirSync(dir)) {
    const fullPath = resolve(dir, entry);
    const stats = statSync(fullPath);
    if (stats.isDirectory()) {
      results.push(...collectFilesWithExtension(fullPath, ext));
    } else if (fullPath.endsWith(ext)) {
      results.push(fullPath);
    }
  }

  return results;
};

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

const parseRouteDocument = (routePath: string) => {
  const html = readFileSync(htmlFilePathForRoute(routePath), "utf8");
  const window = new Window({ url: `${SITE_ORIGIN}${routePath}` });
  window.document.write(html);
  return window.document;
};

const assertCleanHeadingHierarchy = (doc: Document, routePath: string) => {
  const headings = Array.from(doc.querySelectorAll("h1, h2, h3, h4, h5, h6"));
  const h1s = headings.filter((el) => el.tagName === "H1");

  expect(h1s.length, `Expected exactly one <h1> on ${routePath}`).toBe(1);
  expect(headings[0]?.tagName, `Expected first heading to be <h1> on ${routePath}`).toBe("H1");

  let previousLevel = 1;
  for (let index = 1; index < headings.length; index += 1) {
    const heading = headings[index]!;
    const level = Number(heading.tagName.slice(1));
    expect(
      level,
      `Heading level skipped on ${routePath}: ${headings[index - 1]?.tagName} -> ${heading.tagName}`,
    ).toBeLessThanOrEqual(previousLevel + 1);
    previousLevel = level;
  }

  const h1Text = h1s[0]?.textContent?.trim() ?? "";
  const firstH2 = headings.find((el) => el.tagName === "H2");
  if (firstH2) {
    expect(
      firstH2.textContent?.trim(),
      `Expected no duplicate adjacent H2 repeating H1 on ${routePath}`,
    ).not.toBe(h1Text);
  }
};

describe("unified CV (/cv) and consolidated Contact (/contact)", () => {
  it("renders a single H1, unbroken heading hierarchy, complete chronological Appointments, education, honors, certifications, and Research Collaborations on /cv across EN, DE, and ES", () => {
    const expectations: Record<
      Locale,
      {
        collaborationsHeading: string;
        btuCollab: string;
        tuCollab: string;
        fuCollab: string;
        pikCollab: string;
        btuRole: string;
        lecturerRole: string;
        phdDegree: string;
      }
    > = {
      en: {
        collaborationsHeading: "Research Collaborations",
        btuCollab: "Brandenburg University of Technology Cottbus-Senftenberg",
        tuCollab: "Technical University of Berlin",
        fuCollab: "Free University of Berlin",
        pikCollab: "Potsdam Institute for Climate Impact Research (PIK)",
        btuRole: "Postdoctoral Researcher",
        lecturerRole: "Lecturer",
        phdDegree: "PhD (Dr. rer. nat.), Climatology",
      },
      de: {
        collaborationsHeading: "Forschungskooperationen",
        btuCollab: "Brandenburgische Technische Universität Cottbus-Senftenberg",
        tuCollab: "Technische Universität Berlin",
        fuCollab: "Freie Universität Berlin",
        pikCollab: "Potsdam-Institut für Klimafolgenforschung (PIK)",
        btuRole: "Wissenschaftlicher Mitarbeiter (Postdoc)",
        lecturerRole: "Lehrbeauftragter",
        phdDegree: "Promotion (Dr. rer. nat.), Klimatologie",
      },
      es: {
        collaborationsHeading: "Colaboraciones de investigación",
        btuCollab: "Universidad Técnica de Brandeburgo Cottbus-Senftenberg",
        tuCollab: "Universidad Técnica de Berlín",
        fuCollab: "Universidad Libre de Berlín",
        pikCollab: "Instituto de Potsdam para la Investigación del Impacto Climático (PIK)",
        btuRole: "Investigador postdoctoral",
        lecturerRole: "Docente",
        phdDegree: "Doctorado (Dr. rer. nat.), Climatología",
      },
    };

    for (const locale of LOCALES) {
      const expected = expectations[locale];
      const routePath = localizePath("/cv", locale);
      const doc = parseRouteDocument(routePath);

      assertCleanHeadingHierarchy(doc, routePath);

      const mainText = doc.querySelector("main#main-content")?.textContent ?? "";

      // Complete chronological appointments: 7 entries starting with BTU PostDoc, lecturing end-dated 12/2025
      const appointments = Array.from(doc.querySelectorAll(".appointment-item"));
      expect(appointments.length, `Expected all 7 appointments on ${routePath}`).toBe(7);
      expect(appointments[0]?.textContent).toContain(expected.btuRole);
      expect(appointments[0]?.textContent).toContain("10/2026");
      expect(appointments[1]?.textContent).toContain("Alganize GmbH");
      expect(appointments[2]?.textContent).toContain("2019");
      expect(appointments[3]?.textContent).toContain("08/2019 – 02/2026");
      expect(appointments[4]?.textContent).toContain(expected.lecturerRole);
      expect(appointments[4]?.textContent).toContain("10/2019 – 12/2025");
      expect(appointments[5]?.textContent).toContain("02/2019 – 07/2019");
      expect(appointments[6]?.textContent).toContain("02/2017 – 01/2019");

      // Education, honors, certifications
      expect(mainText).toContain(expected.phdDegree);
      expect(mainText).toContain("magna cum laude");
      expect(mainText).toContain("Certified BeeGFS System Engineer");

      // Research Collaborations section (academic/institutional partners, not consulting clients)
      const collabSection = doc.querySelector("[data-cv-section='research-collaborations']");
      expect(
        collabSection,
        `Expected Research Collaborations section on ${routePath}`,
      ).not.toBeNull();
      const collabText = collabSection?.textContent ?? "";
      expect(collabText).toContain(expected.collaborationsHeading);
      expect(collabText).toContain(expected.btuCollab);
      expect(collabText).toContain(expected.tuCollab);
      expect(collabText).toContain(expected.fuCollab);
      expect(collabText).toContain(expected.pikCollab);
      expect(collabText).not.toContain("farm-food-climate");
    }
  });

  it("removes stale static CV PDFs from dist/, exposes a localized Print / Save as PDF button with print CSS, and updates Terms of Use wording", () => {
    // No stale PDF files anywhere in dist/
    const emittedPdfs = collectFilesWithExtension(DIST_DIR, ".pdf");
    expect(
      emittedPdfs,
      `Did not expect any static PDFs in dist/: ${emittedPdfs.join(", ")}`,
    ).toEqual([]);

    // No stale source CV PDFs in frontend/src/assets
    const srcAssetsDir = resolve(import.meta.dirname, "../../src/assets");
    expect(existsSync(resolve(srcAssetsDir, "schmidt-benjamin-cv.pdf"))).toBe(false);
    expect(existsSync(resolve(srcAssetsDir, "schmidt-benjamin-cv-en.pdf"))).toBe(false);

    const printLabels: Record<Locale, string> = {
      en: "Print / Save as PDF",
      de: "Drucken / Als PDF speichern",
      es: "Imprimir / Guardar como PDF",
    };

    for (const locale of LOCALES) {
      const cvPath = localizePath("/cv", locale);
      const html = readFileSync(htmlFilePathForRoute(cvPath), "utf8");
      const doc = parseRouteDocument(cvPath);

      expect(html).not.toContain("schmidt-benjamin-cv");
      expect(doc.querySelector('a[href$=".pdf"], a[download]')).toBeNull();

      const printButton = doc.querySelector<HTMLButtonElement>("button.cv-print-btn");
      expect(printButton, `Expected Print / Save as PDF button on ${cvPath}`).not.toBeNull();
      expect(printButton?.getAttribute("type")).toBe("button");
      expect(printButton?.textContent?.trim()).toContain(printLabels[locale]);
    }

    // Emitted CSS must contain publication-grade @media print rules hiding chrome/print button and handling page breaks
    const cssFiles = collectFilesWithExtension(resolve(DIST_DIR, "assets"), ".css");
    const combinedCss = cssFiles.map((filePath) => readFileSync(filePath, "utf8")).join("\n");
    expect(combinedCss).toMatch(/@media print/);
    expect(combinedCss).toContain("@page");
    expect(combinedCss).toContain(".cv-print-btn");
    expect(combinedCss).toMatch(/break-inside:\s*avoid/);

    // Terms of Use must no longer reference static downloadable CV PDFs
    const staleTermsPatterns: Record<Locale, RegExp> = {
      en: /downloadable CV|downloading documents/i,
      de: /herunterladbaren Lebenslaufs|Herunterladen von Dokumenten/i,
      es: /curr[ií]culum descargable|descarga de documentos/i,
    };

    for (const locale of LOCALES) {
      const termsPath = localizePath("/terms", locale);
      const termsDoc = parseRouteDocument(termsPath);
      const termsText = termsDoc.querySelector("main#main-content")?.textContent ?? "";
      expect(
        termsText,
        `Found stale static-download CV reference in Terms of Use on ${termsPath}`,
      ).not.toMatch(staleTermsPatterns[locale]);
    }
  });

  it("consolidates verified external profiles into /contact with Public Contact, Berlin location, safe mailto: links, noopener noreferrer on external links, and zero fallback icons", () => {
    const locationByLocale: Record<Locale, string> = {
      en: "Berlin, Germany",
      de: "Berlin, Deutschland",
      es: "Berlín, Alemania",
    };

    const requiredProfileHrefs = [
      "https://orcid.org/0000-0002-9669-3360",
      "https://scholar.google.de/citations?hl=de&user=cRAeTxYAAAAJ",
      "https://github.com/benatouba/",
      "https://www.linkedin.com/in/dr-benjamin-schmidt/",
      "https://www.b-tu.de/fg-meteorologie/",
      "https://garden.benrlschmidt.de",
    ] as const;

    for (const locale of LOCALES) {
      const contactPath = localizePath("/contact", locale);
      const doc = parseRouteDocument(contactPath);

      assertCleanHeadingHierarchy(doc, contactPath);

      const mainEl = doc.querySelector("main#main-content");
      const mainText = mainEl?.textContent ?? "";

      // Public Contact and Berlin base location
      expect(mainText).toContain("benjamin.schmidt@b-tu.de");
      expect(mainText).toContain(locationByLocale[locale]);

      // All 6 verified external profiles must be linked in main content
      for (const href of requiredProfileHrefs) {
        const link = mainEl?.querySelector(`a[href="${href}"]`);
        expect(link, `Expected verified profile link ${href} on ${contactPath}`).not.toBeNull();
        expect(link?.getAttribute("target")).toBe("_blank");
        const relTokens = (link?.getAttribute("rel") ?? "").split(/\s+/);
        expect(relTokens, `Expected noopener on ${href} (${contactPath})`).toContain("noopener");
        expect(relTokens, `Expected noreferrer on ${href} (${contactPath})`).toContain(
          "noreferrer",
        );
      }

      // Check mailto: links never set target="_blank", and every target="_blank" link has noopener + noreferrer
      for (const basePath of ["/", "/cv", "/contact"] as const) {
        const routePath = localizePath(basePath, locale);
        const routeDoc = parseRouteDocument(routePath);

        const mailtoLinks = Array.from(routeDoc.querySelectorAll('a[href^="mailto:"]'));
        expect(mailtoLinks.length, `Expected mailto: links on ${routePath}`).toBeGreaterThan(0);
        for (const mailtoLink of mailtoLinks) {
          expect(
            mailtoLink.getAttribute("target"),
            `mailto: link on ${routePath} must not open a blank tab`,
          ).not.toBe("_blank");
        }

        const blankLinks = Array.from(routeDoc.querySelectorAll('a[target="_blank"]'));
        for (const extLink of blankLinks) {
          const href = extLink.getAttribute("href") ?? "";
          const relTokens = (extLink.getAttribute("rel") ?? "").split(/\s+/);
          expect(relTokens, `Missing noopener on ${href} (${routePath})`).toContain("noopener");
          expect(relTokens, `Missing noreferrer on ${href} (${routePath})`).toContain("noreferrer");
        }
      }

      // Zero '?' fallback icon paths on /cv and /contact
      for (const basePath of ["/cv", "/contact"] as const) {
        const routePath = localizePath(basePath, locale);
        const routeDoc = parseRouteDocument(routePath);
        const fallbackPaths = Array.from(routeDoc.querySelectorAll("svg path")).filter(
          (path) => path.getAttribute("d") === mdiHelpCircleOutline,
        );
        expect(
          fallbackPaths.length,
          `Found ${fallbackPaths.length} fallback '?' icon(s) on ${routePath}`,
        ).toBe(0);
      }
    }
  });

  it("retires /career and /profiles from prerendered output, sitemap.xml, and navigation, and configures non-looping 301 redirects in _redirects", () => {
    const retiredPaths = [
      "/career",
      "/de/career",
      "/es/career",
      "/profiles",
      "/de/profiles",
      "/es/profiles",
    ] as const;

    // Retired routes must NOT be emitted as static HTML pages
    for (const retiredPath of retiredPaths) {
      const filePath = htmlFilePathForRoute(retiredPath);
      expect(
        existsSync(filePath),
        `Did not expect prerendered HTML for retired route ${retiredPath}`,
      ).toBe(false);
    }

    // sitemap.xml must exclude /career and /profiles across all locales
    const sitemapXml = readFileSync(resolve(DIST_DIR, "sitemap.xml"), "utf8");
    expect(sitemapXml).not.toMatch(/\/(de\/|es\/)?(career|profiles)\b/);

    // Navigation and homepage must not link to retired /career or /profiles routes
    for (const locale of LOCALES) {
      const homeDoc = parseRouteDocument(localizePath("/", locale));
      const allHrefs = Array.from(homeDoc.querySelectorAll("a[href]")).map(
        (anchor) => anchor.getAttribute("href") ?? "",
      );
      for (const retiredPath of retiredPaths) {
        expect(
          allHrefs,
          `Found link to retired route ${retiredPath} on ${localizePath("/", locale)}`,
        ).not.toContain(retiredPath);
      }
    }

    // Netlify _redirects must map retired routes to /cv and /contact via non-looping 301 rules before SPA fallback
    const redirectsContent = readFileSync(resolve(DIST_DIR, "_redirects"), "utf8");
    const parsedRules = redirectsContent
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0 && !line.startsWith("#"))
      .map((line) => {
        const [from = "", to = "", status = ""] = line.split(/\s+/);
        return { from, to, status };
      });

    // No self-looping rules
    for (const rule of parsedRules) {
      expect(rule.from, `Redirect loop detected: ${rule.from} -> ${rule.to}`).not.toBe(rule.to);
    }

    const fallbackIndex = parsedRules.findIndex(
      (rule) => rule.from === "/*" && rule.to === "/index.html" && rule.status === "200",
    );
    expect(fallbackIndex, "Expected SPA fallback rule /* /index.html 200").toBeGreaterThan(-1);

    const requiredRedirects = [
      { from: "/career", to: "/cv", status: "301" },
      { from: "/de/career", to: "/de/cv", status: "301" },
      { from: "/es/career", to: "/es/cv", status: "301" },
      { from: "/profiles", to: "/contact", status: "301" },
      { from: "/de/profiles", to: "/de/contact", status: "301" },
      { from: "/es/profiles", to: "/es/contact", status: "301" },
    ] as const;

    for (const expectedRule of requiredRedirects) {
      const index = parsedRules.findIndex(
        (rule) =>
          rule.from === expectedRule.from &&
          rule.to === expectedRule.to &&
          rule.status === expectedRule.status,
      );
      expect(
        index,
        `Missing 301 redirect rule: ${expectedRule.from} -> ${expectedRule.to}`,
      ).toBeGreaterThan(-1);
      expect(
        index,
        `Redirect rule ${expectedRule.from} -> ${expectedRule.to} must appear before SPA fallback`,
      ).toBeLessThan(fallbackIndex);
    }
  });
});
