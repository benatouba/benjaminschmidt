import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { mdiHelpCircleOutline } from "@mdi/js";
import { Window } from "happy-dom";
import { describe, expect, it } from "vitest";

const DIST_DIR = resolve(import.meta.dirname, "../../dist");
const SITE_ORIGIN = "https://benrlschmidt.de";
const PUBLIC_CONTACT_EMAIL = "benjamin.schmidt@b-tu.de";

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

const assertValidHeadingHierarchy = (doc: ReturnType<typeof parseHtml>, routePath: string) => {
  const headings = Array.from(
    doc.querySelectorAll("main h1, main h2, main h3, main h4, main h5, main h6"),
  );
  const h1Count = headings.filter((el) => el.tagName === "H1").length;
  expect(h1Count, `Expected exactly one <h1> on ${routePath}`).toBe(1);

  let previousLevel = 0;
  for (const heading of headings) {
    const level = Number(heading.tagName.slice(1));
    if (previousLevel > 0) {
      expect(
        level,
        `Skipped heading level on ${routePath}: h${previousLevel} -> h${level} ("${heading.textContent?.trim()}")`,
      ).toBeLessThanOrEqual(previousLevel + 1);
    }
    previousLevel = level;
  }
};

describe("Consulting Track (/consulting) and /services retirement", () => {
  it("prerenders /consulting across EN, DE, and ES with advisory offerings, Alganize showcase linking to alganize.de, Consulting Clients, and non-binding Public Contact CTA", () => {
    const expectations: Record<
      Locale,
      {
        navLabel: string;
        nonBindingPattern: RegExp;
        modellingPattern: RegExp;
        softwarePattern: RegExp;
        hpcPattern: RegExp;
      }
    > = {
      en: {
        navLabel: "Consulting",
        nonBindingPattern: /non-binding|does not (form|create|constitute) a binding contract/i,
        modellingPattern: /regional climate modelling|climate-data advisory/i,
        softwarePattern: /scientific software|data pipelines/i,
        hpcPattern: /HPC|Linux/i,
      },
      de: {
        navLabel: "Beratung",
        nonBindingPattern: /unverbindlich|keinen verbindlichen Vertrag/i,
        modellingPattern: /Regionale Klimamodellierung|Klimadaten/i,
        softwarePattern: /Wissenschaftliche Software|Datenpipelines/i,
        hpcPattern: /HPC|Linux/i,
      },
      es: {
        navLabel: "Consultoría",
        nonBindingPattern: /no vinculante|no constituye un contrato vinculante/i,
        modellingPattern: /Modelización climática regional|datos climáticos/i,
        softwarePattern: /Software científico|canalizaciones/i,
        hpcPattern: /HPC|Linux/i,
      },
    };

    for (const locale of LOCALES) {
      const routePath = localizePath("/consulting", locale);
      const filePath = htmlFilePathForRoute(routePath);
      expect(existsSync(filePath), `Expected prerendered file for ${routePath}`).toBe(true);

      const doc = parseHtml(readFileSync(filePath, "utf8"));
      expect(doc.documentElement.getAttribute("lang")).toBe(locale);
      assertValidHeadingHierarchy(doc, routePath);

      // Zero '?' fallback icon paths on /consulting
      const fallbackIcons = Array.from(doc.querySelectorAll("svg path")).filter(
        (pathEl) => pathEl.getAttribute("d") === mdiHelpCircleOutline,
      );
      expect(fallbackIcons.length, `Found fallback '?' icon(s) on ${routePath}`).toBe(0);

      // Navigation exposes localized Consulting link
      const navLink = doc.querySelector(`nav.nav-links a[href="${routePath}"]`);
      expect(navLink, `Expected header nav link to ${routePath}`).not.toBeNull();
      expect(navLink?.textContent?.trim()).toBe(expectations[locale].navLabel);

      const mainText = doc.querySelector("main#main-content")?.textContent ?? "";

      // Three commercial advisory offerings
      expect(mainText).toMatch(expectations[locale].modellingPattern);
      expect(mainText).toMatch(expectations[locale].softwarePattern);
      expect(mainText).toMatch(expectations[locale].hpcPattern);

      // Applied Alganize showcase linking to https://alganize.de (not status.alganize.de)
      const alganizeLink = doc.querySelector('main a[href="https://alganize.de"]');
      expect(alganizeLink, `Expected https://alganize.de link on ${routePath}`).not.toBeNull();
      expect(alganizeLink?.getAttribute("rel")).toContain("noopener");
      expect(alganizeLink?.getAttribute("rel")).toContain("noreferrer");
      expect(mainText).toContain("Alganize");
      expect(mainText).not.toContain("status.alganize.de");

      // Consulting Clients include Alganize GmbH and farm-food-climate
      const clientsSection = doc.querySelector("#consulting-clients");
      expect(clientsSection, `Expected #consulting-clients section on ${routePath}`).not.toBeNull();
      const clientsText = clientsSection?.textContent ?? "";
      expect(clientsText).toContain("Alganize GmbH");
      expect(clientsText).toContain("farm-food-climate");

      // Public Contact direct inquiry CTA without target="_blank", plus non-binding framing
      const ctaSection = doc.querySelector("#consulting-cta");
      expect(ctaSection, `Expected #consulting-cta section on ${routePath}`).not.toBeNull();
      const mailtoLink = ctaSection?.querySelector(`a[href="mailto:${PUBLIC_CONTACT_EMAIL}"]`);
      expect(mailtoLink, `Expected mailto CTA link on ${routePath}`).not.toBeNull();
      expect(mailtoLink?.getAttribute("target")).toBeNull();
      expect(ctaSection?.textContent ?? "").toMatch(expectations[locale].nonBindingPattern);
    }
  });

  it("retires /services with non-looping 301 redirects to /consulting across all locales and updates sitemap.xml", () => {
    for (const locale of LOCALES) {
      const retiredPath = localizePath("/services", locale);
      expect(
        existsSync(htmlFilePathForRoute(retiredPath)),
        `Retired route ${retiredPath} should not be prerendered`,
      ).toBe(false);
    }

    const redirectsPath = resolve(DIST_DIR, "_redirects");
    expect(existsSync(redirectsPath)).toBe(true);
    const redirectLines = readFileSync(redirectsPath, "utf8")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0 && !line.startsWith("#"));

    const rules = redirectLines.map((line) => {
      const [from, to, status] = line.split(/\s+/);
      return { from, to, status };
    });

    const expectedRedirects = [
      { from: "/services", to: "/consulting", status: "301" },
      { from: "/de/services", to: "/de/consulting", status: "301" },
      { from: "/es/services", to: "/es/consulting", status: "301" },
    ];

    for (const expected of expectedRedirects) {
      expect(rules).toContainEqual(expected);
    }

    // No self-loops (from === to after stripping trailing slashes)
    for (const rule of rules) {
      if (rule.status === "301" || rule.status === "302") {
        expect(rule.from?.replace(/\/+$/, "")).not.toBe(rule.to?.replace(/\/+$/, ""));
      }
    }

    // SPA fallback remains last
    expect(rules.at(-1)).toEqual({ from: "/*", to: "/index.html", status: "200" });

    // sitemap.xml includes /consulting across EN/DE/ES and excludes /services
    const sitemapXml = readFileSync(resolve(DIST_DIR, "sitemap.xml"), "utf8");
    for (const locale of LOCALES) {
      expect(sitemapXml).toContain(
        `<loc>${SITE_ORIGIN}${localizePath("/consulting", locale)}</loc>`,
      );
      expect(sitemapXml).not.toContain(
        `<loc>${SITE_ORIGIN}${localizePath("/services", locale)}</loc>`,
      );
    }
  });
});

describe("Academic Research Projects (/projects) with GArua and Research Computing & HPC", () => {
  it("presents GArua (DFG FOR 5938, subproject A2) as Active alongside completed academic projects and Research Computing & HPC, without Alganize cards", () => {
    const statusByLocale: Record<Locale, { active: string; completed: string; timeframe: string }> =
      {
        en: { active: "Active", completed: "Completed", timeframe: "10/2026 – present" },
        de: { active: "Aktiv", completed: "Abgeschlossen", timeframe: "10/2026 – heute" },
        es: { active: "Activo", completed: "Finalizado", timeframe: "10/2026 – actualidad" },
      };

    for (const locale of LOCALES) {
      const routePath = localizePath("/projects", locale);
      const doc = parseHtml(readFileSync(htmlFilePathForRoute(routePath), "utf8"));
      assertValidHeadingHierarchy(doc, routePath);

      const projectCards = Array.from(doc.querySelectorAll("#projects .project-card"));
      expect(projectCards.length, `Expected 5 academic Research Projects on ${routePath}`).toBe(5);

      // Lead project is GArua (DFG FOR 5938, subproject A2) marked Active
      const leadCard = projectCards[0];
      const leadText = leadCard?.textContent ?? "";
      expect(leadText).toContain("GArua");
      expect(leadText).toContain("DFG FOR 5938");
      expect(leadText).toContain("A2");
      expect(leadText).toContain("WRF");
      expect(leadText).toContain("Galápagos");
      expect(leadText).toContain(statusByLocale[locale].timeframe);
      expect(leadCard?.querySelector(".status-badge")?.textContent?.trim()).toBe(
        statusByLocale[locale].active,
      );

      // Remaining 4 projects are the completed academic software/data projects
      const remainingCards = projectCards.slice(1);
      const remainingText = remainingCards.map((card) => card.textContent ?? "").join("\n");
      expect(remainingText).toContain("DARWIN");
      expect(remainingText).toContain("MaRESS");
      expect(remainingText).toContain("[UC]²");
      expect(remainingText).toContain("UCO Berlin");
      for (const card of remainingCards) {
        expect(card.querySelector(".status-badge")?.textContent?.trim()).toBe(
          statusByLocale[locale].completed,
        );
      }

      // Zero Alganize commercial cards or links on /projects
      const mainText = doc.querySelector("main#main-content")?.textContent ?? "";
      expect(mainText).not.toContain("Alganize");
      expect(doc.querySelector('main a[href*="alganize.de"]')).toBeNull();

      // External project links have rel="noopener noreferrer"
      const externalProjectLinks = Array.from(
        doc.querySelectorAll<HTMLAnchorElement>('#projects a[target="_blank"]'),
      );
      expect(externalProjectLinks.length).toBeGreaterThan(0);
      for (const link of externalProjectLinks) {
        expect(link.getAttribute("rel")).toContain("noopener");
        expect(link.getAttribute("rel")).toContain("noreferrer");
      }

      // Research Computing & HPC section rendered on /projects below projects
      const infraSection = doc.querySelector("main #infrastructure");
      expect(infraSection, `Expected #infrastructure section on ${routePath}`).not.toBeNull();
      const infraText = infraSection?.textContent ?? "";
      expect(infraText).toContain("BeeGFS");
      expect(infraText).toContain("Linux");
      expect(infraText).toContain("Ansible");
      expect(infraText).toContain("NixOS");
      expect(infraText).toContain("WRF");
    }
  });

  it("purges status.alganize.de completely from all built HTML and JS artifacts", () => {
    const builtFiles = [
      ...collectFilesWithExtension(DIST_DIR, ".html"),
      ...collectFilesWithExtension(resolve(DIST_DIR, "assets"), ".js"),
    ];

    expect(builtFiles.length).toBeGreaterThan(0);

    for (const filePath of builtFiles) {
      const contents = readFileSync(filePath, "utf8");
      expect(contents, `Found status.alganize.de in built artifact ${filePath}`).not.toContain(
        "status.alganize.de",
      );
    }
  });
});

describe("Separation of Research Collaborations and Consulting Clients", () => {
  it("lists only academic institutions (BTU, TU Berlin, FU Berlin, PIK) in Research Collaborations and only commercial engagements (Alganize GmbH, farm-food-climate) in Consulting Clients across EN, DE, and ES", () => {
    const institutionNamesByLocale: Record<
      Locale,
      { btu: string; tu: string; fu: string; pik: string }
    > = {
      en: {
        btu: "Brandenburg University of Technology Cottbus-Senftenberg",
        tu: "Technical University of Berlin",
        fu: "Free University of Berlin",
        pik: "Potsdam Institute for Climate Impact Research (PIK)",
      },
      de: {
        btu: "Brandenburgische Technische Universität Cottbus-Senftenberg",
        tu: "Technische Universität Berlin",
        fu: "Freie Universität Berlin",
        pik: "Potsdam-Institut für Klimafolgenforschung (PIK)",
      },
      es: {
        btu: "Universidad Técnica de Brandeburgo Cottbus-Senftenberg",
        tu: "Universidad Técnica de Berlín",
        fu: "Universidad Libre de Berlín",
        pik: "Instituto de Potsdam para la Investigación del Impacto Climático (PIK)",
      },
    };

    for (const locale of LOCALES) {
      const expected = institutionNamesByLocale[locale];

      // Homepage Research Collaborations section
      const homePath = localizePath("/", locale);
      const homeDoc = parseHtml(readFileSync(htmlFilePathForRoute(homePath), "utf8"));
      const homeCollabSection = homeDoc.querySelector("#research-collaborations");
      expect(
        homeCollabSection,
        `Expected #research-collaborations section on ${homePath}`,
      ).not.toBeNull();
      const homeCollabText = homeCollabSection?.textContent ?? "";
      expect(homeCollabText).toContain(expected.btu);
      expect(homeCollabText).toContain(expected.tu);
      expect(homeCollabText).toContain(expected.fu);
      expect(homeCollabText).toContain(expected.pik);
      expect(homeCollabText).not.toContain("farm-food-climate");
      expect(homeCollabText).not.toContain("Alganize");

      // CV Research Collaborations card
      const cvPath = localizePath("/cv", locale);
      const cvDoc = parseHtml(readFileSync(htmlFilePathForRoute(cvPath), "utf8"));
      const cvCollabCard = cvDoc.querySelector("#cv-research-collaborations");
      expect(cvCollabCard, `Expected #cv-research-collaborations on ${cvPath}`).not.toBeNull();
      const cvCollabText = cvCollabCard?.textContent ?? "";
      expect(cvCollabText).toContain(expected.btu);
      expect(cvCollabText).toContain(expected.tu);
      expect(cvCollabText).toContain(expected.fu);
      expect(cvCollabText).toContain(expected.pik);
      expect(cvCollabText).not.toContain("farm-food-climate");
      expect(cvCollabText).not.toContain("Alganize");

      // Consulting page Consulting Clients section
      const consultingPath = localizePath("/consulting", locale);
      const consultingDoc = parseHtml(readFileSync(htmlFilePathForRoute(consultingPath), "utf8"));
      const consultingClientsSection = consultingDoc.querySelector("#consulting-clients");
      expect(
        consultingClientsSection,
        `Expected #consulting-clients section on ${consultingPath}`,
      ).not.toBeNull();
      const consultingClientsText = consultingClientsSection?.textContent ?? "";
      expect(consultingClientsText).toContain("Alganize GmbH");
      expect(consultingClientsText).toContain("farm-food-climate");
      expect(consultingClientsText).not.toContain(expected.btu);
      expect(consultingClientsText).not.toContain(expected.tu);
      expect(consultingClientsText).not.toContain(expected.fu);
      expect(consultingClientsText).not.toContain("PIK");
    }
  });
});
